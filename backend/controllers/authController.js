"use strict";

const { Users, Roles, Teams } = require("../models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const variables = require("../config/variables");
const mailer = require("../services/mailer");
const utils = require("./utils");

/**
 * Health-Check Endpoint
 */
exports.index = (req, res) => {
  res.sendStatus(200);
};

/**
 * Registrierung mit Email-Duplikatsprüfung, Passwort-Hashing,
 * Erstellung Aktivierungstoken und versenden Aktivierungslink.
 * Antwort ohne sensible Daten.
 */
exports.registerUser = async (req, res, next) => {
  try {
    const existingUser = await Users.findOne({
      where: { email: req.body.email },
    });
    if (existingUser) {
      const error = new Error(
        "User could not be created because a user with this email already exists."
      );
      error.status = 409;
      error.title = "Duplicate email";
      error.instance = `${req.method} ${req.originalUrl}`;
      return next(error);
    }

    const salt = await bcrypt.genSalt(10);
    req.body.password = await bcrypt.hash(req.body.password, salt);
    delete req.body.password_confirmation;
    req.body.activation_token = utils.createActivationToken();
    req.body.role_id = 1; // Default Rolle

    const newUser = await Users.create(req.body);

    mailer.sendActivationLink(
      newUser.email,
      newUser.id,
      req.body.activation_token,
      newUser.first_name,
      null,
      ({ err }) => {
        if (err) {
          const error = new Error(
            `Activation link wasn't sent to the new account with email ${newUser.email}.`
          );
          error.status = 401;
          error.title = "Activation link not sent";
          error.instance = `${req.method} ${req.originalUrl}`;
          return next(error);
        }
        const userObj = { ...newUser.toJSON() };
        delete userObj.password;
        delete userObj.activation_token;
        res.status(200).json(userObj);
      }
    );
  } catch (err) {
    next(err);
  }
};

/**
 * Benutzer-Login mit Passwortprüfung, Aktivierungscheck,
 * Token-Erstellung und Rückgabe. Refresh-Token wird als HttpOnly-Cookie gesetzt.
 */
exports.loginUser = async (req, res, next) => {
  try {
    const user = await Users.findOne({
      where: { email: req.body.email },
      include: [
        { model: Roles, as: "role", attributes: ["name"] },
        { model: Teams, as: "teams", attributes: ["team_name"] },
      ],
    });

    if (!user) {
      const error = new Error("Username and password don't match.");
      error.status = 401;
      error.title = "Login failed";
      error.instance = `${req.method} ${req.originalUrl}`;
      return next(error);
    }

    if (!user.activated) {
      const error = new Error(
        "You must activate your account. Look into your email box for the activation link."
      );
      error.status = 403;
      error.title = "Account not activated";
      error.instance = `${req.method} ${req.originalUrl}`;
      return next(error);
    }

    const isPasswordCorrect = await bcrypt.compare(
      req.body.password,
      user.password
    );
    if (!isPasswordCorrect) {
      const error = new Error("Username and password don't match.");
      error.status = 401;
      error.title = "Login failed";
      error.instance = `${req.method} ${req.originalUrl}`;
      return next(error);
    }

    const userInfo = {
      firstName: user.first_name,
      lastName: user.last_name,
      nickname: user.nickname || null,
      role: user.role?.name,
      email: req.body.email,
      id: user.id,
    };

    await Users.update({ last_login: new Date() }, { where: { id: user.id } });

    const accessToken = jwt.sign(
      userInfo,
      variables.authentication.access_token_secret,
      { expiresIn: "30s" }
    );
    const refreshToken = jwt.sign(
      userInfo,
      variables.authentication.refresh_token_secret,
      { expiresIn: "120s" }
    );

    await Users.update(
      { refresh_token: refreshToken, updated_at: new Date() },
      { where: { id: user.id } }
    );

    res.cookie("jwt", refreshToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      success: true,
      status: "Logged in",
      role: userInfo.role,
      accessToken,
      error: null,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Logout: Löscht Refresh-Token aus DB und entfernt Cookie.
 */
exports.logoutUser = async (req, res, next) => {
  try {
    if (!req.user) {
      const error = new Error("You are not logged in.");
      error.status = 400;
      error.title = "Not logged in";
      error.instance = `${req.method} ${req.originalUrl}`;
      return next(error);
    }
    const refreshToken = req.cookies?.jwt;
    if (!refreshToken) return res.sendStatus(401);

    const foundUser = await Users.findOne({
      where: { refresh_token: refreshToken },
    });
    if (foundUser) {
      await foundUser.update({ refresh_token: "" });
    }
    res.clearCookie("jwt", { httpOnly: true, sameSite: "None" });
    res.status(204).json({ success: true, status: "Logged out" });
  } catch (err) {
    next(err);
  }
};

/**
 * Aktivierung des Benutzeraccounts via Aktivierungstoken
 */
exports.activateAccount = async (req, res, next) => {
  try {
    const { userId, activationToken } = req.params;

    const user = await Users.findByPk(userId);
    if (!user) {
      const error = new Error("User not found.");
      error.status = 404;
      error.title = "Not Found";
      return next(error);
    }

    if (user.activated) {
      return res
        .status(200)
        .json({ success: true, message: "Account already activated." });
    }

    if (user.activation_token !== activationToken) {
      const error = new Error("Invalid activation token.");
      error.status = 400;
      error.title = "Invalid Token";
      return next(error);
    }

    user.activated = true;
    user.email_verified = true;
    user.activation_token = null;
    await user.save();

    return res
      .status(200)
      .json({ success: true, message: "Account activated successfully." });
  } catch (err) {
    next(err);
  }
};

/**
 * Sendet Aktivierungslink erneut per Email
 */
exports.resendActivationLink = async (req, res, next) => {
  try {
    const email = req.params.email || req.user?.email;
    if (!email) {
      const error = new Error("Email address must be provided.");
      error.status = 400;
      error.title = "Bad Request";
      return next(error);
    }

    const user = await Users.findOne({ where: { email } });
    if (!user) {
      const error = new Error(`User with email ${email} not found.`);
      error.status = 404;
      error.title = "Not Found";
      return next(error);
    }

    if (user.activated) {
      return res
        .status(200)
        .json({ success: true, message: "Account already activated." });
    }

    if (!user.activation_token) {
      user.activation_token = utils.createActivationToken();
      await user.save();
    }

    mailer.sendActivationLink(
      user.email,
      user.id,
      user.activation_token,
      user.first_name,
      null,
      ({ err }) => {
        if (err) {
          const error = new Error("Activation link could not be sent.");
          error.status = 500;
          error.title = "Mail Error";
          return next(error);
        }
        return res
          .status(200)
          .json({
            success: true,
            message: "Activation link resent successfully.",
          });
      }
    );
  } catch (err) {
    next(err);
  }
};

/**
 * Löscht Benutzeraccount (optional mit Authorisierungsprüfung)
 */
exports.deleteUserAccount = async (req, res, next) => {
  try {
    const userId = req.params.userId || req.user?.id;
    if (!userId) {
      const error = new Error("User ID must be provided.");
      error.status = 400;
      error.title = "Bad Request";
      return next(error);
    }

    if (userId != req.user?.id) {
      const error = new Error("Unauthorized to delete this user.");
      error.status = 403;
      error.title = "Forbidden";
      return next(error);
    }

    const user = await Users.findByPk(userId);
    if (!user) {
      const error = new Error("User not found.");
      error.status = 404;
      error.title = "Not Found";
      return next(error);
    }

    await user.destroy();

    return res
      .status(200)
      .json({ success: true, message: "User account deleted successfully." });
  } catch (err) {
    next(err);
  }
};
