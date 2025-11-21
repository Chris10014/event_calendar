const db = require("../models");
const Roles = db.Roles;
const { rolePermissions } = require("../permissions/rolePermissions");

/**
 * Einfacher Index-Handler (API alive)
 */
exports.index = (req, res, next) => {
  res.sendStatus(200);
};

/**
 * Alle Rollen abrufen mit Berechtigungsscope
 */
exports.getAllRoles = (req, res, next) => {
  Roles.findAll({ where: req.query })
    .then((roles) => {
      res.status(200).json(scopedUsers(req.user, roles));
    })
    .catch((err) => next(err));
};

/**
 * Neue Rolle erstellen, prüft auf leeres Body
 */
exports.createRole = (req, res, next) => {
  if (!Object.keys(req.body).length) {
    console.log("Empty request body", req.body);
    return res.status(400).json({ message: "Data is missing." });
  }

  Roles.create(req.body)
    .then((role) => {
      console.log("Role created:", role);
      res.status(201).json(role);
    })
    .catch((err) => next(err));
};

/**
 * PUT auf Root-Route nicht unterstützt
 */
exports.updateRole = (req, res, next) => {
  res.status(403).send("PUT operation not supported on /roles");
};

/**
 * DELETE auf Root-Route nicht unterstützt (ohne Query)
 */
exports.deleteRoles = (req, res, next) => {
  if (Object.entries(req.query).length === 0) {
    return res
      .status(403)
      .send("Delete not supported on /roles without query parameters.");
  }
  res.status(403).send("Delete operation not supported on /roles.");
};

/**
 * Einzelne Rolle nach Id abrufen
 */
exports.getRoleById = (req, res, next) => {
  Roles.findByPk(req.params.roleId)
    .then((role) => {
      if (!role) {
        return res
          .status(404)
          .json({ message: `No Role with Id ${req.params.roleId} found.` });
      }
      res.status(200).json(role);
    })
    .catch((err) => next(err));
};

/**
 * POST auf role/:id nicht unterstützt
 */
exports.createRoleWithId = (req, res, next) => {
  res.status(403).send("POST operation not supported on /roles/:roleId");
};

/**
 * Rolle anhand Id aktualisieren
 */
exports.updateRoleById = (req, res, next) => {
  const roleId = req.params.roleId;
  Roles.findByPk(roleId)
    .then((role) => {
      if (!role) {
        return res
          .status(404)
          .json({ message: `No Role with Id ${roleId} found.` });
      }
      return role.update(req.body);
    })
    .then((updatedRole) => {
      if (updatedRole) {
        res.status(200).json(updatedRole);
      }
    })
    .catch((err) => next(err));
};

/**
 * Rolle anhand Id löschen
 */
exports.deleteRoleById = (req, res, next) => {
  const roleId = req.params.roleId;
  Roles.findByPk(roleId)
    .then((role) => {
      if (!role) {
        return res
          .status(404)
          .json({ message: `No Role with Id ${roleId} found.` });
      }
      return role.destroy();
    })
    .then(() => {
      console.log(`Role with id ${roleId} deleted.`);
      res.status(200).json({ message: `Role with Id ${roleId} deleted.` });
    })
    .catch((err) => next(err));
};

/**
 * Scoped Role Queries
 * Filtert Rollen abhängig von den Berechtigungen des anfragenden Nutzers
 *
 * @param {Object} me - Nutzerobjekt
 * @param {Array} roles - Alle Rollen
 * @returns {Array|Error} Gefilterte Rollen oder Fehler, falls keine Rolle gesetzt
 */
const scopedUsers = (me, roles) => {
  if (!me.role_id) {
    const err = new Error("You don't have any role assigned.");
    err.status = 400;
    err.title = "Role is missing";
    throw err;
  }

  const permission = rolePermissions
    .can(me.role.name.toLowerCase())
    .readAny("roles");
  if (permission.granted) return roles;

  return roles.filter((role) => role.id === me.role_id);
};
