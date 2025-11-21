const express = require("express");
const cors = require("./cors");
const raceController = require("../controllers/raceController");
const authMiddleware = require("../middlewares/auth");
const {
  isAllowedToCreateRaces,
  isAllowedToHandleRacesById,
} = require("../middlewares/accessControls/racesResource");

const raceRouter = express.Router();

// Middleware für JSON Parsing auf alle Anfragen
raceRouter.use(express.json());

/**
 * Routen für /api/v1/races
 * GET: Alle Rennen (public)
 * POST: Neues Rennen (auth + Rechte)
 * PUT, DELETE: Nicht unterstützt (403)
 */
raceRouter
  .route("/api/v1/races")
  .options(cors.corsWithOptions, (req, res) => res.sendStatus(200))
  .get(cors.cors, raceController.getAllRaces)
  .post(
    cors.corsWithOptions,
    authMiddleware.isLoggedIn,
    isAllowedToCreateRaces,
    raceController.createRace
  )
  .put(authMiddleware.isLoggedIn, raceController.updateRace) // 403 not supported
  .delete(authMiddleware.isLoggedIn, raceController.deleteRaces); // 403 not supported

/**
 * Routen für /api/v1/races/:raceId
 * GET: Einzelnes Rennen (public)
 * POST: Nicht unterstützt (403)
 * PUT, DELETE: Auth + Rechte erforderlich
 */
raceRouter
  .route("/api/v1/races/:raceId")
  .options(cors.corsWithOptions, (req, res) => res.sendStatus(200))
  .get(cors.cors, raceController.getRaceById)
  .post(authMiddleware.isLoggedIn, raceController.createRaceWithId) // 403 not supported
  .put(
    cors.corsWithOptions,
    authMiddleware.isLoggedIn,
    isAllowedToHandleRacesById("update"),
    raceController.updateRaceById
  )
  .delete(
    cors.corsWithOptions,
    authMiddleware.isLoggedIn,
    isAllowedToHandleRacesById("delete"),
    raceController.deleteRaceById
  );

module.exports = raceRouter;
