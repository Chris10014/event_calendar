const { Users } = require("../models");
const jwt = require("jsonwebtoken");
const variables = require("../config/variables");

/**
 * Handler für das Erneuern eines Access Tokens mittels Refresh-Token aus Cookie.
 */
const handleRefreshToken = (req, res) => {
  const cookies = req.cookies;
  if (!cookies?.jwt) {
    return res.status(401).json({ success: false, status: "No jwt found." });
  }
  const refreshToken = cookies.jwt;

  Users.findOne({ where: { refresh_token: refreshToken } })
    .then((foundUser) => {
      if (!foundUser) {
        return res
          .status(403)
          .json({ success: false, status: "Unknown user", error: null });
      }
      jwt.verify(
        refreshToken,
        variables.authentication.refresh_token_secret,
        (err, decodedUser) => {
          if (err || foundUser.email !== decodedUser.email) {
            return res.status(403).json({
              success: false,
              status: "Error or unknown user",
              error: err,
            });
          }
          // Neuen Access-Token ausstellen
          const accessToken = jwt.sign(
            {
              firstName: decodedUser.firstName,
              lastName: decodedUser.lastName,
              nickname: decodedUser.nickname,
              role: decodedUser.role,
              email: decodedUser.email,
              id: decodedUser.id,
            },
            variables.authentication.access_token_secret,
            { expiresIn: "30s" }
          );
          return res.status(200).json({
            success: true,
            status: "Token refreshed",
            accessToken,
            error: null,
          });
        }
      );
    })
    .catch((err) => {
      res
        .status(500)
        .json({ success: false, status: "Server error", error: err });
    });
};

module.exports = { handleRefreshToken };
