module.exports = {
  /**
   * Validiert die Daten, die bei der Registrierung übermittelt werden.
   * Prüft, ob alle Pflichtfelder vorhanden sind und Längen-/Konsistenzbedingungen erfüllt werden.
   * Wenn ein Validation-Fehler auftritt, wird mit Status 400 und einer JSON-Fehlermeldung geantwortet.
   * Andernfalls wird `next()` aufgerufen, damit der Request weiter verarbeitet wird.
   */
  validateRegistrationData: (req, res, next) => {
    // Prüfe, ob body leer ist
    if (!Object.keys(req.body).length) {
      res.statusCode = 400;
      res.type("json");
      res.json({
        success: false,
        status: "Empty object",
        error: "Data is missing.",
      });
      return;
    }

    // Vorname: Pflichtfeld, Länge 3-30 Zeichen
    if (
      !req.body.first_name ||
      req.body.first_name.length < 3 ||
      req.body.first_name.length > 30
    ) {
      res.statusCode = 400;
      res.type("json");
      res.json({
        success: false,
        status: "First_name length failure",
        error: "First name doesn't have 3 to 30 letters.",
      });
      return;
    }

    // Nachname: Pflichtfeld, Länge 3-30 Zeichen
    if (
      !req.body.last_name ||
      req.body.last_name.length < 3 ||
      req.body.last_name.length > 30
    ) {
      res.statusCode = 400;
      res.type("json");
      res.json({
        success: false,
        status: "Last_name length failure",
        error: "Last name doesn't have 3 to 30 letters.",
      });
      return;
    }

    // Nickname: optional, wenn vorhanden Länge 3-30 Zeichen
    if (
      (req.body.nickname && req.body.nickname.length < 3) ||
      (req.body.nickname && req.body.nickname.length > 30)
    ) {
      res.statusCode = 400;
      res.type("json");
      res.json({
        success: false,
        status: "Nickname length failure",
        error: "Nickname doesn't have 3 to 30 letters.",
      });
      return;
    }

    // Passwort: Pflichtfeld, Länge 6-64 Zeichen
    if (
      !req.body.password ||
      req.body.password.length < 6 ||
      req.body.password.length > 64
    ) {
      res.statusCode = 400;
      res.type("json");
      res.json({
        success: false,
        status: "Password length failure",
        error: "Password doesn't consist of 6 to 64 characters.",
      });
      return;
    }

    // Passwortbestätigung: Pflichtfeld, muss mit Passwort übereinstimmen
    if (
      !req.body.password_confirmation ||
      req.body.password !== req.body.password_confirmation
    ) {
      res.statusCode = 400;
      res.type("json");
      res.json({
        success: false,
        status: "Password failure",
        error: "Passwords don't match.",
      });
      return;
    }

    // Alle Prüfungen bestanden, weiter mit nächster Middleware/Controller
    next();
  },
};
