"use strict";

// Import des Model-Objekts "Users" und verwandter Modelle aus Sequelize-DB-Setup
const db = require("../models");
const Users = db.Users;
const Roles = db.Roles;
const Teams = db.Teams;

const mailer = require("../services/mailer");
const utils = require("./utils");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const { rolePermissions } = require("../permissions/rolePermissions");

// Basis-Endpunkt; einfach Status senden
exports.index = (req, res, next) => {
  res.sendStatus(200);
};

// Alle Benutzer abrufen, dabei nur erlaubte Felder zurückgeben und Rollen/Teams mitliefern
exports.getAllUsers = (req, res, next) => {

  Users.findAll({
    where: req.query,
    attributes: { exclude: ["password"] }, // Passwort nicht zurückgeben
    include: [
      { model: Roles, as: "role", attributes: ["name"] },
      { model: Teams, as: "teams", attributes: ["team_name"] },
    ],
  })
    .then(
      (users) => {
        return res.status(200).json(scopedUsers(req.user, users));
      },
      (err) => next(err)
    )
    .catch((err) => next(err));
};

// Neuen Benutzer anlegen
exports.createUser = async (req, res, next) => {
  try {
    // Prüfen, ob Email bereits existiert
    const existingUser = await Users.findOne({
      where: { email: req.body.email },
    });
    if (existingUser) {
      const error = new Error(
        `A user with email ${req.body.email} already exists.`
      );
      error.status = 409;
      error.title = "Duplicate email";
      return next(error);
    }

    // Passwort ggf. generieren, dann hashen
    let sanitizedData = req.permission.filter(req.body);
    if (!sanitizedData.password || sanitizedData.password.length === 0) {
      sanitizedData.password = crypto.randomBytes(4).toString("hex");
    }
    const salt = await bcrypt.genSalt(10);
    sanitizedData.password = await bcrypt.hash(sanitizedData.password, salt);

    // Passwortbestätigung entfernen, nicht Teil des Models
    delete sanitizedData.password_confirmation;

    // Aktivierungs-Token erzeugen
    const activationToken = utils.createActivationToken();
    sanitizedData.activation_token = activationToken;

    // Rolle defaulten auf user (1), wenn keinen Wert angegeben
    sanitizedData.role_id = sanitizedData.role_id || 1;

    // Benutzer erstellen
    const user = await Users.create(sanitizedData);

    // Aktivierungslink per Mail senden
    mailer.sendActivationLink(
      user.email,
      user.id,
      activationToken,
      user.first_name,
      sanitizedData.password,
      ({ err }) => {
        if (err) {
          const error = new Error(
            `Activation link wasn't sent to the new account with email ${user.email}. Please request activation again.`
          );
          error.status = 401;
          error.title = "Activation link not sent";
          error.user = user;
          return next(error);
        }
        return res.status(201).json(user);
      }
    );
  } catch (err) {
    return next(err);
  }
};

// PUT auf /users nicht erlaubt
exports.updateUser = (req, res, next) => {
   if (!me || !me.role_id) {
     const err = new Error("No authenticated user or missing role_id!");
     err.status = 400;
     throw err;
   }
  const error = new Error("PUT operation is not supported on /users.");
  error.status = 405;
  error.title = "Method not allowed";
  next(error);
};

// DELETE auf /users ohne Filter nicht erlaubt
exports.deleteUsers = (req, res, next) => {
  const error = new Error("DELETE operation is not supported on /users.");
  error.status = 405;
  error.title = "Method not allowed";
  next(error);
};

// Einen Benutzer nach ID abfragen
exports.getUserById = (req, res, next) => {
  const userId = req.params.userId;
  if (!userId) {
    const error = new Error("The id of a user must be provided.");
    error.status = 400;
    error.title = "Data missing";
    return next(error);
  }
  Users.findByPk(userId, {
    include: [
      { model: Roles, as: "role", attributes: ["name"] },
      { model: Teams, as: "teams", attributes: ["team_name"] },
    ],
    attributes: { exclude: ["password"] },
  })
    .then((user) => {
      if (!user) {
        const error = new Error(`User with id ${userId} not found.`);
        error.status = 404;
        error.title = "Unknown user";
        return next(error);
      }
      // Zugriff basierend auf Benutzerrechten einschränken
      res.status(200).json(req.permission.filter(user.dataValues));
    })
    .catch((err) => next(err));
};

// POST /users/:id nicht unterstützt
exports.createUserWithId = (req, res, next) => {
  const error = new Error("POST operation is not supported on /users/:id");
  error.status = 405;
  error.title = "Method not allowed";
  next(error);
};

// Benutzer mit ID updaten
exports.updateUserById = async (req, res, next) => {
  const userId = req.params.userId;
  if (!userId) {
    const error = new Error("The id of a user must be provided.");
    error.status = 400;
    error.title = "Data missing";
    return next(error);
  }
  try {
    const user = await Users.findByPk(userId);
    if (!user) {
      const error = new Error(`No User with id ${userId} found.`);
      error.status = 400;
      error.title = "Unknown userId";
      return next(error);
    }
    req.body.updated_at = new Date();
    const sanitizedData = req.permission.filter(req.body);
    const updatedUser = await user.update(sanitizedData);
    res.status(200).json(updatedUser);
  } catch (err) {
    next(err);
  }
};

// Benutzer mit ID löschen
exports.deleteUserById = async (req, res, next) => {
  const userId = req.params.userId;
  if (!userId) {
    const error = new Error("The id of a user must be provided.");
    error.status = 400;
    error.title = "Data missing";
    return next(error);
  }
  try {
    const user = await Users.findByPk(userId);
    if (!user) {
      const error = new Error(`No User with id ${userId} found.`);
      error.status = 404;
      error.title = "Unknown userId";
      return next(error);
    }
    await user.destroy();
    res.status(200).json({
      success: true,
      title: "User deleted",
      details: `User with Id ${userId} deleted.`,
      instance: `${req.method} ${req.originalUrl}`,
    });
  } catch (err) {
    next(err);
  }
};

// Scoped users, d.h. Filterung basierend auf Rollen- und Nutzerrechten
const scopedUsers = (me, users) => {
  if (!me.role_id) {
    const err = new Error();
    err.status = 400;
    err.title = "Role is missing";
    err.message = "You don't have any role assigned.";
    throw err;
  }
  const permission = rolePermissions
    .can(me.role.name.toLowerCase())
    .readAny("users");
  if (permission.granted) return users;
  // Nur eigener Benutzer wird zurückgegeben
  return users.filter((user) => user.id * 1 === me.id * 1);
};
