const Users = require("../models/users");
const jwt = require("jsonwebtoken");
const variables = require("../config/variables");

const handleRefreshToken = (req, res) => {
  const cookies = req.cookies;
  console.log("req: ", req)
  if (!cookies?.jwt) {
    console.log("handleRefreshToken: warum lande ich hier? ", cookies)
    res.status(401).json({ success: false, status: "No jwt found."});
    return;
  }
  const refreshToken = cookies.jwt;
  console.log("refreshToken cookie: ", refreshToken)

  Users.findOne( { where: { refresh_token: refreshToken }})
  .then((foundUser) => {
    if (!foundUser) {
    res.sendStatus(403).json({ success: true, status: "Unknown user", error: null });
    return;
    }
    // evaluate jwt
    jwt.verify(refreshToken, variables.authentication.refresh_token_secret, (err, decodedUser) => {
      if (err || foundUser.email !== decodedUser.email) {
        res.sendStatus(403).json({ success: false, status: "Error or unknown user", error: err });
        return;
      }
      console.log("refreshToken: ", refreshToken);
      console.log("decoded: ", decodedUser);
      const accessToken = jwt.sign(
        { 
        firstname: decodedUser.firstName, 
        lastName: decodedUser.lastName,
        nickname: decodedUser.nickname,
        role: decodedUser.role,
        email: decodedUser.email,
        id: decodedUser.id
      }, 
      variables.authentication.access_token_secret, { expiresIn: "30s" });
      console.log("new accessToken: ", accessToken);
      res.status(200).json({ success: true, status: "Token refreshed", accessToken: accessToken, error: null });
      return;
      // res.json({ accessToken });
    });

  })
  
};

module.exports = { handleRefreshToken };