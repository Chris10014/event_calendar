"use strict";

const jwt = require("jsonwebtoken");
const variables = require("../config/variables");
const { Users, Roles, Teams } = require("../models");

module.exports = {
  /**
   * Prüft, ob ein gültiger JWT Access-Token im Authorization-Header enthalten ist.
   * Wenn gültig, wird der referenzierte User inkl. Rolle und Teams geladen und in req.user gespeichert.
   * @param req
   * @param res
   * @param next
   */
  isLoggedIn: (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const accessToken = authHeader && authHeader.split(" ")[1];

    if (!accessToken) {
      const error = new Error(
        "The access token isn't present in your request."
      );
      error.status = 401;
      error.title = "Access token missing";
      error.instance = `${req.method} ${req.originalUrl}`;
      return next(error);
    }

    jwt.verify(
      accessToken,
      variables.authentication.access_token_secret,
      (err, decoded) => {
        if (err) {
          const error = new Error(
            "Your access token is not valid. Login again."
          );
          error.status = 403;
          error.title = "Invalid access token";
          error.instance = `${req.method} ${req.originalUrl}`;
          error.error = err;
          return next(error);
        }

        // Lade User-Daten inklusive Rolle und Teams, Passwort wird ausgeschlossen
        Users.findByPk(decoded.id, {
          include: [
            { model: Roles, as: "role" },
            { model: Teams, as: "teams" },
          ],
          attributes: { exclude: ["password"] },
        })
          .then((user) => {
            if (!user) {
              const error = new Error("User not found.");
              error.status = 404;
              error.title = "User not found";
              return next(error);
            }
            req.user = user; // setze User-Daten ins Request-Objekt
            next();
          })
          .catch(next);
      }
    );
  },

  /**
   * Middleware zum Prüfen, ob der angemeldete User Team Captain eines Teams ist.
   * Erwartet, dass req.user bereits gesetzt ist.
   * @param req
   * @param res
   * @param next
   */
  isTeamCaptain: (req, res, next) => {
    if (!req.user) {
      const error = new Error("User is not authenticated.");
      error.status = 401;
      error.title = "Unauthorized";
      return next(error);
    }

    // Prüfe, ob Nutzer in einem der Teams Team-Captain ist
    const isCaptain = req.user.teams.some(
      (team) =>
        team.users_have_teams && team.users_have_teams.team_captain === true
    );

    if (!isCaptain) {
      const error = new Error("User is not team captain.");
      error.status = 403;
      error.title = "Forbidden";
      return next(error);
    }

    next();
  },

  /**
   * Middleware zum Rollen-Checking
   * @param roleName Name der Rolle die erwartet wird (z.B. "admin")
   * @returns Middleware-Funktion
   */
  hasRole: (roleName) => {
    return (req, res, next) => {
      if (!req.user) {
        const error = new Error("User is not authenticated.");
        error.status = 401;
        error.title = "Unauthorized";
        return next(error);
      }
      if (!req.user.role || req.user.role.name !== roleName) {
        const error = new Error(
          `User does not have required role: ${roleName}`
        );
        error.status = 403;
        error.title = "Forbidden";
        return next(error);
      }
      next();
    };
  },
};
