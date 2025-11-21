const db = require("../models");
const EventDates = db.EventDates;

// Alle EventDates abrufen
exports.getAllEventDates = async (req, res, next) => {
  try {
    const eventDates = await EventDates.findAll({ where: req.query });
    res.status(200).json(eventDates);
  } catch (err) {
    next(err);
  }
};

// Einzelnes EventDate nach ID abrufen
exports.getEventDateById = async (req, res, next) => {
  try {
    const eventDate = await EventDates.findByPk(req.params.eventDateId);
    if (eventDate) {
      res.status(200).json(eventDate);
    } else {
      res
        .status(404)
        .json({
          message: `EventDate mit Id ${req.params.eventDateId} nicht gefunden.`,
        });
    }
  } catch (err) {
    next(err);
  }
};

// Neues EventDate anlegen
exports.createEventDate = async (req, res, next) => {
  if (!Object.keys(req.body).length) {
    return res.status(400).json({ message: "Keine Daten übermittelt." });
  }
  try {
    const newEventDate = await EventDates.create(req.body);
    res.status(201).json(newEventDate);
  } catch (err) {
    next(err);
  }
};

// EventDate aktualisieren
exports.updateEventDateById = async (req, res, next) => {
  try {
    const eventDate = await EventDates.findByPk(req.params.eventDateId);
    if (!eventDate) {
      return res
        .status(404)
        .json({
          message: `EventDate mit Id ${req.params.eventDateId} nicht gefunden.`,
        });
    }
    const updated = await eventDate.update(req.body);
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

// EventDate löschen
exports.deleteEventDateById = async (req, res, next) => {
  try {
    const eventDate = await EventDates.findByPk(req.params.eventDateId);
    if (!eventDate) {
      return res
        .status(404)
        .json({
          message: `EventDate mit Id ${req.params.eventDateId} nicht gefunden.`,
        });
    }
    await eventDate.destroy();
    res
      .status(200)
      .json({
        message: `EventDate mit Id ${req.params.eventDateId} gelöscht.`,
      });
  } catch (err) {
    next(err);
  }
};
