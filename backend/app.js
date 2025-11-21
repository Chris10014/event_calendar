"use strict";

// Import benötigter Module
const express = require("express");

// Express-App initialisieren
const app = express();
const port = 5000;

// Route für die Startseite
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Server starten und Port überwachen
app.listen(port, () => {
  console.log(`sportEventsServer app listening on port ${port}`);
});