const cors = require("cors");

// Liste der erlaubten Ursprünge (Whitelisted Origins) für CORS-Anfragen
const whitelist = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "https://localhost:3443",
  "http://localhost:3001",
  "http://localhost:3002",
];

/**
 * Funktion zur dynamischen Konfiguration der CORS-Optionen.
 * Überprüft den Ursprungsheader der Anfrage gegen die Whitelist.
 *
 * @param {Object} req - Express Request Objekt
 * @param {Function} callback - Callback Funktion, um die CORS-Optionen zu setzen
 */
const corsOptionsDelegate = (req, callback) => {
  // Ursprungs-URL aus dem Header auslesen
  const origin = req.header("Origin");

  console.log("CORS origin:", origin);

  // Überprüfen, ob der Origin in der Whitelist ist
  const corsOptions = whitelist.includes(origin)
    ? { origin: true } // Wenn erlaubt, aktivieren wir CORS für diese Origin
    : { origin: false }; // Sonst wird CORS nicht erlaubt

  console.log("CORS options:", corsOptions);

  // Callback aufrufen und die ermittelten Optionen übergeben
  callback(null, corsOptions);
};

// Exportierte Middleware, die CORS für alle Origins erlaubt (offen)
exports.cors = cors();

// Exportierte Middleware, die CORS nur für Whitelist-Origins aktiviert
exports.corsWithOptions = cors(corsOptionsDelegate);
