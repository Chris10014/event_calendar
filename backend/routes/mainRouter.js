const express = require("express");

// Importiere alle Subrouter aus dem aktuellen Verzeichnis 'routes'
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
const refreshTokenRouter = require("./refreshTokenRouter"); // ✅ Neu hinzugefügt

// Erzeuge eine neue Router-Instanz für die Hauptroutenverwaltung
const mainRouter = express.Router();

/**
 * Montiere die einzelnen Subrouter mit ihren Basis-Pfaden.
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
mainRouter.use("/api/v1/auth", refreshTokenRouter); // ✅ /api/v1/refresh

module.exports = mainRouter;
