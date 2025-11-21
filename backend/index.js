"use strict";

/**
 * Projekt: sportEventsServer
 * Startpunkt/Entry-File für den Server
 * Zur automatischen Codeformatierung: STRG + K + F / STRG + K + D
 */

// Modul-Importe
const express = require("express");
const path = require("path"); // für Pfadangaben (z.B. Konfigs)
const logger = require("morgan"); // HTTP-Logger
const cors = require("cors");
const cookieParser = require("cookie-parser");

// DB und Konfiguration
const sequelize = require("./services/database");
const variables = require("./config/variables"); // Umgebungsvariablen (Port etc.)

// Import Router
const authRouter = require("./routes/authRouter");
const userRouter = require("./routes/userRouter");
const refreshTokenRouter = require("./routes/refreshTokenRouter");
const roleRouter = require("./routes/roleRouter");
const countryRouter = require("./routes/countryRouter");
const teamRouter = require("./routes/teamRouter");
const sportRouter = require("./routes/sportRouter");
const sportEventRouter = require("./routes/sportEventRouter");
const eventDateRouter = require("./routes/eventDateRouter");
const raceRouter = require("./routes/raceRouter");
const courseRouter = require("./routes/courseRouter");
const sendMailRouter = require("./routes/sendMailRouter");
// const authMiddleware = require("./middlewares/auth"); // aktuell auskommentiert

// App-Initialisierung
const app = express();
const PORT = variables.port || 5000;

// Middleware
app.use(
  cors({
    origin: ["http://localhost:3000", "https://localhost:3443"],
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
app.use(logger("dev")); // API-Logging
app.use(express.json()); // Body-Parser für JSON
app.use(cookieParser()); // Cookies auslesen

// API-Routing
app.use(authRouter);
app.use(userRouter);
app.use(refreshTokenRouter);

// Zugangsschutz-Middleware für nachfolgende Routen (aktivieren falls nötig)
// app.use(authMiddleware.isLoggedIn);

app.use(roleRouter);
app.use(countryRouter);
app.use(teamRouter);
app.use(sportRouter);
app.use(sportEventRouter);
app.use(eventDateRouter);
app.use(raceRouter);
app.use(courseRouter);
app.use(sendMailRouter);

// Root-Route für Status oder Willkommensnachricht
app.get("/", (req, res) => {
  res
    .status(200)
    .json({ message: "API läuft. Endpunkte siehe Dokumentation." });
});

// 404-Handler
app.use((req, res, next) => {
  const error = new Error("Resource not found. Please check your request url.");
  error.status = 404;
  error.title = "Not found";
  next(error);
});

// Globaler Error-Handler
app.use((error, req, res, next) => {
  res.status(error.status || 500);
  error.details = error.message || "Something went wrong";
  error.title = error.title || "Error";
  res.json({ error });
  console.log("\nFrom error handler: ", error, "\n");
});

// Server-Start
app.listen(PORT, () => {
  console.log(`sportEventsServer app listening on port ${PORT}`);
});

/**
 * Optional: Datenbank-Sync mit Anpassung für Entwicklungsumgebung
 *
 * sequelize.sync({ alter: true })
 *   .then(() => console.log("Datenbank synchronisiert."))
 *   .catch((err) => console.error("Datenbanksync-Fehler:", err));
 */
