const express = require("express");

// Import der Controller-Methoden für Course-Operationen
const courseController = require("../controllers/courseController");

// Import Auth-Middleware und Zugriffskontroll-Middleware
const authMiddleware = require("../middlewares/auth");
const {
  isAllowedToHandleCoursesById,
  isAllowedToCreateCourses,
} = require("../middlewares/accessControls/coursesResource");

const courseRouter = express.Router();

// Middleware, um eingehende JSON-Daten automatisch zu parsen
courseRouter.use(express.json());

// Routen für Collection "Courses"
courseRouter
  .route("/api/v1/courses")
  // GET: Alle Kurse abrufen
  .get(courseController.getAllCourses)

  // POST: Neuen Kurs erstellen (nur für angemeldete und berechtigte Nutzer)
  .post(
    authMiddleware.isLoggedIn,
    isAllowedToCreateCourses,
    courseController.createCourse
  );

// PUT für alle Kurse wird nicht verwendet, deshalb ausgelassen

// DELETE für alle Kurse wird nicht implementiert, daher auskommentiert
// .delete(authMiddleware.isLoggedIn, courseController.deleteCourses);

// Routen für einzelne Kurse anhand ihrer ID
courseRouter
  .route("/api/v1/courses/:courseId")
  // GET: Kursdetails anhand Kurs-ID abrufen
  .get(courseController.getCourseById)

  // PUT: Kurs aktualisieren (nur für angemeldete Nutzer mit Update-Recht)
  .put(
    authMiddleware.isLoggedIn,
    isAllowedToHandleCoursesById("update"),
    courseController.updateCourseById
  )

  // DELETE: Kurs löschen (nur für angemeldete Nutzer mit Lösch-Recht)
  .delete(
    authMiddleware.isLoggedIn,
    isAllowedToHandleCoursesById("delete"),
    courseController.deleteCourseById
  );

module.exports = courseRouter;
