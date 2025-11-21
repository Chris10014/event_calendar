const express = require("express");
const roleController = require("../controllers/roleController");
const authMiddleware = require("../middlewares/auth");
const {
  isAllowedToHandleRolesById,
  isAllowedToCreateRoles,
} = require("../middlewares/accessControls/rolesResource");

const roleRouter = express.Router();
roleRouter.use(express.json());

/**
 * Routen für /api/v1/roles
 * - GET: Alle Rollen abrufen (auth erforderlich)
 * - POST: Neue Rolle anlegen (auth + spezielle Rechte)
 * - PUT, DELETE auf Root: nicht unterstützt (Status 403)
 */
roleRouter
  .route("/api/v1/roles")
  .get(authMiddleware.isLoggedIn, roleController.getAllRoles)
  .post(
    authMiddleware.isLoggedIn,
    isAllowedToCreateRoles,
    roleController.createRole
  )
  .put(authMiddleware.isLoggedIn, authMiddleware.hasRole("admin"), (req, res) =>
    res.status(403).send("PUT operation not supported on /roles")
  ) // explizit 403
  .delete(
    authMiddleware.isLoggedIn,
    authMiddleware.hasRole("admin"),
    (req, res) =>
      res.status(403).send("DELETE operation not supported on /roles")
  ); // explizit 403

/**
 * Routen für /api/v1/roles/:roleId
 * - GET: Einzelne Rolle abrufen (auth + Rechte)
 * - POST: Erstellen mit ID nicht unterstützt (403)
 * - PUT: Rolle aktualisieren (auth + Rechte)
 * - DELETE: Rolle löschen (auth + Rechte)
 */
roleRouter
  .route("/api/v1/roles/:roleId")
  .get(
    authMiddleware.isLoggedIn,
    isAllowedToHandleRolesById("read"),
    roleController.getRoleById
  )
  .post(authMiddleware.isLoggedIn, isAllowedToCreateRoles, (req, res) =>
    res.status(403).send("POST operation not supported on /roles/:roleId")
  ) // explizit 403
  .put(
    authMiddleware.isLoggedIn,
    isAllowedToHandleRolesById("update"),
    roleController.updateRoleById
  )
  .delete(
    authMiddleware.isLoggedIn,
    isAllowedToHandleRolesById("delete"),
    roleController.deleteRoleById
  );

module.exports = roleRouter;
