const express = require("express");
const morgan = require("morgan");
require("dotenv").config();

const app = express();
const mainRouter = require("./routes/mainRouter"); // Pfad anpassen

app.use(express.json());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
  console.log("Entwicklungsmodus aktiv - detailliertes Logging");
} else if (process.env.NODE_ENV === "production") {
  app.use(morgan("combined"));
  console.log("Produktionsmodus aktiv");
}

app.use("/", mainRouter); // mainRouter einbinden

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server läuft auf Port ${PORT}`);
});
