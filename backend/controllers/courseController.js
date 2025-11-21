const db = require("../models");

// Zugriff auf die Course-Datenbanktabelle/Model
const Courses = db.Courses;

/**
 * Alle Kurse abrufen
 * Ermöglicht das Abrufen aller Kurse, optional mit Filter über Query-Parameter.
 */
exports.getAllCourses = async (req, res, next) => {
  try {
    // Suche alle Kurse, ggf. gefiltert nach req.query Parametern
    const courses = await Courses.findAll({ where: req.query });
    res.status(200).json(courses);
  } catch (err) {
    next(err);
  }
};

/**
 * Einzelnen Kurs anhand ID abrufen
 * Liefert die Kursdetails zurück, falls vorhanden.
 */
exports.getCourseById = async (req, res, next) => {
  try {
    const course = await Courses.findByPk(req.params.courseId);
    if (course) {
      res.status(200).json(course);
    } else {
      // Kurs mit gegebener ID nicht gefunden
      res.status(404).json({
        message: `Course mit Id ${req.params.courseId} nicht gefunden.`,
      });
    }
  } catch (err) {
    next(err);
  }
};

/**
 * Neuen Kurs anlegen
 * Legt einen neuen Kurs mit Daten aus req.body an.
 */
exports.createCourse = async (req, res, next) => {
  if (!Object.keys(req.body).length) {
    // Keine Daten zum Erstellen übermittelt
    return res.status(400).json({ message: "Keine Daten übermittelt." });
  }
  try {
    const newCourse = await Courses.create(req.body);
    res.status(201).json(newCourse);
  } catch (err) {
    next(err);
  }
};

/**
 * Kurs anhand ID aktualisieren
 * Findet den Kurs per ID und aktualisiert mit Daten aus req.body.
 */
exports.updateCourseById = async (req, res, next) => {
  try {
    const course = await Courses.findByPk(req.params.courseId);
    if (!course) {
      return res.status(404).json({
        message: `Course mit Id ${req.params.courseId} nicht gefunden.`,
      });
    }
    const updated = await course.update(req.body);
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

/**
 * Kurs anhand ID löschen
 * Löscht den Kurs mit der angegebenen ID aus der Datenbank.
 */
exports.deleteCourseById = async (req, res, next) => {
  try {
    const course = await Courses.findByPk(req.params.courseId);
    if (!course) {
      return res.status(404).json({
        message: `Course mit Id ${req.params.courseId} nicht gefunden.`,
      });
    }
    await course.destroy();
    res.status(204).send(); // Erfolgreich gelöscht, kein Inhalt zurück
  } catch (err) {
    next(err);
  }
};
