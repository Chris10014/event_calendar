const express = require("express");
const router = express.Router();
const eventDateController = require("../controllers/eventDateController");
const cors = require("./cors"); // falls CORS Middleware vorhanden ist
const authMiddleware = require("../middlewares/auth"); // falls Auth erforderlich ist

// Routen für /api/v1/eventdates

// Alle EventDates abrufen (public)
router.get("/", cors.cors, eventDateController.getAllEventDates);

// Neues EventDate anlegen (authentifizierte Nutzer)
router.post(
  "/",
  cors.corsWithOptions,
  authMiddleware.isLoggedIn,
  eventDateController.createEventDate
);

// Einzelnes EventDate über ID abrufen (public)
router.get("/:eventDateId", cors.cors, eventDateController.getEventDateById);

// EventDate mit ID aktualisieren (authentifizierte Nutzer)
router.put(
  "/:eventDateId",
  cors.corsWithOptions,
  authMiddleware.isLoggedIn,
  eventDateController.updateEventDateById
);

// EventDate mit ID löschen (authentifizierte Nutzer)
router.delete(
  "/:eventDateId",
  cors.corsWithOptions,
  authMiddleware.isLoggedIn,
  eventDateController.deleteEventDateById
);

module.exports = router;
