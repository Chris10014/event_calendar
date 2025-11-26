const express = require("express");

// Importiere alle Subrouter aus dem aktuellen Verzeichnis 'routes'
// Da diese Datei im 'routes'-Ordner liegt, erfolgt der Import relativ zu diesem Ordner
const countryRouter = require("./countryRouter");
const teamRouter = require("./teamRouter");
const userRouter = require("./userRouter");
const roleRouter = require("./roleRouter");
const authRouter = require("./authRouter");
const sportRouter = require("./sportRouter");
const sportEventRouter = require("./sportEventRouter");
const eventDateRouter = require("./eventDateRouter");
const raceRouter = require("./raceRouter");
const courseRouter = require("./courseRouter");
const sendMailRouter = require("./sendMailRouter");

// Erzeuge eine neue Router-Instanz für die Hauptroutenverwaltung
const mainRouter = express.Router();

/**
 * Montiere die einzelnen Subrouter mit ihren Basis-Pfaden.
 *
 * Beispiel:
 * Der 'countryRouter' behandelt Routen relativ zum Pfad '/api/v1/countries'.
 * So ist die Route '/' im countryRouter unter dem kompletten Pfad '/api/v1/countries' erreichbar.
 */
mainRouter.use("/api/v1/countries", countryRouter);
mainRouter.use("/api/v1/teams", teamRouter);
mainRouter.use("/api/v1/users", userRouter);
mainRouter.use("/api/v1/roles", roleRouter);
mainRouter.use("/api/v1/auth", authRouter);
mainRouter.use("/api/v1/sports", sportRouter);
mainRouter.use("/api/v1/sportevents", sportEventRouter);
mainRouter.use("/api/v1/eventdates", eventDateRouter);
mainRouter.use("/api/v1/races", raceRouter);
mainRouter.use("/api/v1/courses", courseRouter);
mainRouter.use("/api/v1/sendmail", sendMailRouter);

// Exportiere den mainRouter zur Verwendung in der Hauptanwendung (z.B. in index.js)
module.exports = mainRouter;
