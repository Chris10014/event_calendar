// Importiere User- und Team-Modelle sowie die Rollen-Berechtigungen
const Users = require("../../models/users");
const Teams = require("../../models/teams.js");
const { rolePermissions } = require("../../permissions/rolePermissions");

/**
 * Middleware zum Prüfen, ob der angemeldete User die angefragte Aktion
 * (create, read, update, delete) auf das Team mit der angegebenen teamId
 * ausführen darf.
 *
 * @param {string} action - Eine von "create", "read", "update", "delete"
 *
 * @returns {function} Middleware-Funktion, die req.permission setzt oder Fehler weitergibt.
 */
exports.isAllowedToHandleTeamsById = (action) => {
  // Genauer Name der Regel für "Any" und "Own" Aktionen, z.B. "readAny", "readOwn"
  const actionAny = action + "Any";
  const actionOwn = action + "Own";

  return (req, res, next) => {
    // Suche den aktuellen Nutzer mit seiner Rolle und dem Team,
    // wobei geprüft wird, ob er in diesem Team Team-Captain ist
    Users.findByPk(req.user.id, {
      include: [
        {
          model: Teams,
          where: { id: req.params.teamId },
          // Filter in der Verbindungstabelle, ob Nutzer Team-Captain ist
          through: { where: { team_captain: true } },
        },
      ],
    })
      .then((user) => {
        // Prüfe Zugriffsrechte:
        // 1. Wenn User existiert und Team-Captain ist: Nutze actionOwn (Eigene Teams)
        // 2. Sonst nutze actionAny (Admins oder andere Rollen mit globalem Zugriff)
        const permission = user
          ? rolePermissions
              .can(req.user.role.name.toLowerCase())
              [actionOwn]("teams")
          : rolePermissions
              .can(req.user.role.name.toLowerCase())
              [actionAny]("teams");

        if (permission.granted) {
          req.permission = permission; // Berechtigung für spätere Nutzung speichern
          return next();
        }

        // Wenn keine entsprechende Berechtigung besteht, zurückgeben mit Fehler
        const error = new Error(
          `You are not allowed to ${action} data from /teams/${req.params.teamId}.`
        );
        error.status = 403;
        error.title = "Not allowed";
        error.instance = `${req.method} ${req.originalUrl}`;
        return next(error);
      })
      .catch(next); // Fehler sauber an Fehlerbehandlung weitergeben
  };
};
