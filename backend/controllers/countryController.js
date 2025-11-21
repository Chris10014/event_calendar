const db = require("../models");
const Countries = db.Countries;

// Einfacher Index-Handler zeigt, dass API erreichbar ist
exports.index = (req, res, next) => {
  res.sendStatus(200);
};

// Alle Länder abrufen, Filter über Query-Parameter möglich
exports.getAllCountries = (req, res, next) => {
  Countries.findAll({ where: req.query })
    .then((countries) => {
      res.status(200).json(countries);
    })
    .catch((err) => next(err));
};

// Neues Land erstellen, prüft auf leeren Body
exports.createCountry = (req, res, next) => {
  if (!Object.keys(req.body).length) {
    console.log("Empty request body", req.body);
    return res.status(400).json({ message: "Data is missing." });
  }

  Countries.create(req.body)
    .then((country) => {
      console.log("Country created:", country);
      res.status(201).json(country);
    })
    .catch((err) => next(err));
};

// PUT auf Root nicht unterstützt
exports.updateCountry = (req, res, next) => {
  res.status(403).send("PUT operation not supported on /countries");
};

// DELETE auf Root ohne Query nicht erlaubt
exports.deleteCountries = (req, res, next) => {
  if (Object.entries(req.query).length === 0) {
    return res
      .status(403)
      .send("Delete is not supported on /countries without query parameters.");
  }
  res.status(403).send("Delete operation not supported.");
};

// Ein Land anhand ID abrufen, Fehler bei nicht vorhandenem Eintrag
exports.getCountryById = (req, res, next) => {
  Countries.findByPk(req.params.countryId)
    .then((country) => {
      if (!country) {
        return res
          .status(404)
          .json({
            message: `No Country with Id ${req.params.countryId} found.`,
          });
      }
      res.status(200).json(country);
    })
    .catch((err) => next(err));
};

// Erstellen mit ID nicht unterstützt
exports.createCountryWithId = (req, res, next) => {
  res.status(403).send("POST operation not supported on /countries/:countryId");
};

// Land anhand ID aktualisieren, Fehler beim Nichtvorhandensein behandelt
exports.updateCountryById = (req, res, next) => {
  const countryId = req.params.countryId;

  Countries.findByPk(countryId)
    .then((country) => {
      if (!country) {
        return res
          .status(404)
          .json({ message: `No Country with Id ${countryId} found.` });
      }
      return country.update(req.body);
    })
    .then((updatedCountry) => {
      if (updatedCountry) {
        res.status(200).json(updatedCountry);
      }
    })
    .catch((err) => next(err));
};

// Land anhand ID löschen, mit Fehlerbehandlung
exports.deleteCountryById = (req, res, next) => {
  const countryId = req.params.countryId;

  Countries.findByPk(countryId)
    .then((country) => {
      if (!country) {
        return res
          .status(404)
          .json({ message: `No Country with Id ${countryId} found.` });
      }
      return country.destroy();
    })
    .then(() => {
      console.log(`Country with id ${countryId} deleted.`);
      res
        .status(200)
        .json({ message: `Country with Id ${countryId} deleted.` });
    })
    .catch((err) => next(err));
};
