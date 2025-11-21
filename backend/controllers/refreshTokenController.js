const Users = require("../models/users");
const jwt = require("jsonwebtoken");
const variables = require("../config/variables");

/**
 * Handler für das Erneuern des Access-Tokens mittels Refresh-Token aus Cookie.
 *
 * @param {Request} req - Express Request Objekt, erwartet Cookie mit JWT Refresh Token
 * @param {Response} res - Express Response Objekt zur Rückgabe der neuen Tokens oder Fehler
 */
const handleRefreshToken = (req, res) => {
  const cookies = req.cookies;

  // Prüfen, ob Refresh Token Cookie vorhanden ist
  if (!cookies?.jwt) {
    console.log("handleRefreshToken: Kein JWT Cookie gefunden", cookies);
    return res.status(401).json({ success: false, status: "No jwt found." });
  }

  const refreshToken = cookies.jwt;
  console.log("refreshToken Cookie:", refreshToken);

  // Suchen, ob Refresh Token einem User in der DB zugeordnet ist
  Users.findOne({ where: { refresh_token: refreshToken } })
    .then((foundUser) => {
      // Kein User gefunden => kein Zugriff
      if (!foundUser) {
        return res
          .status(403)
          .json({ success: false, status: "Unknown user", error: null });
      }

      // Refresh Token validieren und mit User-Daten abgleichen
      jwt.verify(
        refreshToken,
        variables.authentication.refresh_token_secret,
        (err, decodedUser) => {
          if (err || foundUser.email !== decodedUser.email) {
            return res
              .status(403)
              .json({
                success: false,
                status: "Error or unknown user",
                error: err,
              });
          }

          console.log("Refresh Token valid. Decoded User:", decodedUser);

          // Neuen Access Token mit relevanten Claims generieren
          const accessToken = jwt.sign(
            {
              firstname: decodedUser.firstName,
              lastName: decodedUser.lastName,
              nickname: decodedUser.nickname,
              role: decodedUser.role,
              email: decodedUser.email,
              id: decodedUser.id,
            },
            variables.authentication.access_token_secret,
            { expiresIn: "30s" }
          );

          console.log("Neuer Access Token:", accessToken);

          // Antwort mit neuem Access Token
          return res
            .status(200)
            .json({
              success: true,
              status: "Token refreshed",
              accessToken,
              error: null,
            });
        }
      );
    })
    .catch((err) => {
      console.error("Fehler bei Refresh Token Verifikation:", err);
      res
        .status(500)
        .json({ success: false, status: "Server error", error: err });
    });
};

module.exports = { handleRefreshToken };
