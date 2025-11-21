const db = require("../models");
const Races = db.Races;
const SportEvents = db.SportEvents;
const Sports = db.Sports;

/**
 * Index-Handler (optional, zeigt API ist erreichbar)
 */
exports.index = (req, res, next) => {
  res.sendStatus(200);
};

/**
 * Alle Rennen mit zugehörigen Modellen abrufen
 */
exports.getAllRaces = async (req, res, next) => {
  try {
    const races = await Races.findAll({
      where: req.query,
      include: [
        { model: SportEvents },
        {
          model: Sports,
          as: "sport",
          attributes: { exclude: ["created_at", "updated_at"] },
        },
      ],
    });
    res.status(200).json(races);
  } catch (err) {
    next(err);
  }
};

/**
 * Neues Rennen anlegen, prüft Body auf Daten
 */
exports.createRace = async (req, res, next) => {
  if (!Object.keys(req.body).length) {
    return res.status(400).json({ message: "Data is missing." });
  }
  try {
    const race = await Races.create(req.body);
    console.log("Race created:", race);
    res.status(201).json(race);
  } catch (err) {
    next(err);
  }
};

/**
 * PUT auf Basisroute nicht erlaubt
 */
exports.updateRace = (req, res, next) => {
  res.status(403).send("PUT operation not supported on /races");
};

/**
 * DELETE auf Basisroute nicht erlaubt ohne Query
 */
exports.deleteRaces = (req, res, next) => {
  if (Object.entries(req.query).length === 0) {
    return res
      .status(403)
      .send("Delete is not supported on /races without query parameters.");
  }
  res.status(403).send("Delete operation not supported.");
};

/**
 * Einzelnes Rennen anhand Id abrufen (inklusive Countries falls gesetzt)
 */
exports.getRaceById = async (req, res, next) => {
  try {
    const race = await Races.findByPk(req.params.raceId, {
      include: db.Countries,
    });
    if (!race) {
      return res
        .status(404)
        .json({ message: `No Race with Id ${req.params.raceId} found.` });
    }
    res.status(200).json(race);
  } catch (err) {
    next(err);
  }
};

/**
 * POST mit Id wird nicht unterstützt
 */
exports.createRaceWithId = (req, res, next) => {
  res.status(403).send("POST operation not supported on /races/:raceId");
};

/**
 * Rennen anhand Id aktualisieren mit Fehlerbehandlung
 */
exports.updateRaceById = async (req, res, next) => {
  try {
    const race = await Races.findByPk(req.params.raceId);
    if (!race) {
      return res
        .status(404)
        .json({ message: `No Race with Id ${req.params.raceId} found.` });
    }
    const updated = await race.update(req.body);
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

/**
 * Rennen anhand Id löschen mit Fehlerbehandlung
 */
exports.deleteRaceById = async (req, res, next) => {
  try {
    const race = await Races.findByPk(req.params.raceId);
    if (!race) {
      return res
        .status(404)
        .json({ message: `No Race with Id ${req.params.raceId} found.` });
    }
    await race.destroy();
    console.log(`Race with id ${req.params.raceId} deleted.`);
    res
      .status(200)
      .json({ message: `Race with Id ${req.params.raceId} deleted.` });
  } catch (err) {
    next(err);
  }
};
