const express = require("express");
const cors = require("./cors");
const countryController = require("../controllers/countryController");
const authMiddleware = require("../middlewares/auth");

const countryRouter = express.Router();

// Middleware für JSON Parsing auf allen Routen dieses Routers
countryRouter.use(express.json());

/**
 * Routen für /api/v1/countries
 * - OPTIONS: CORS Preflight
 * - GET: Alle Länder abrufen
 * - POST: Neues Land erstellen (nur für eingeloggte Nutzer)
 * - PUT, DELETE: Nicht unterstützt auf Root-Route
 */
countryRouter
  .route("/api/v1/countries")
  .options(cors.corsWithOptions, (req, res) => {
    res.sendStatus(200);
  })
  .get(cors.cors, countryController.getAllCountries)
  .post(
    cors.corsWithOptions,
    authMiddleware.isLoggedIn,
    countryController.createCountry
  )
  .put(
    cors.corsWithOptions,
    authMiddleware.isLoggedIn,
    countryController.updateCountry
  ) // Nicht unterstützt
  .delete(
    cors.corsWithOptions,
    authMiddleware.isLoggedIn,
    countryController.deleteCountries
  ); // Nicht unterstützt

/**
 * Routen für /api/v1/countries/:countryId
 * - GET: Einzelnes Land abrufen
 * - POST: Nicht unterstützt auf Einzeleintrag
 * - PUT: Land aktualisieren (auth)
 * - DELETE: Land löschen (auth)
 */
countryRouter
  .route("/api/v1/countries/:countryId")
  .get(cors.cors, countryController.getCountryById)
  .post(
    cors.corsWithOptions,
    authMiddleware.isLoggedIn,
    countryController.createCountryWithId
  ) // Nicht unterstützt
  .put(
    cors.corsWithOptions,
    authMiddleware.isLoggedIn,
    countryController.updateCountryById
  )
  .delete(
    cors.corsWithOptions,
    authMiddleware.isLoggedIn,
    countryController.deleteCountryById
  );

module.exports = countryRouter;
