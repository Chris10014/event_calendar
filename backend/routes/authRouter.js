const express = require("express");

// Import aller benötigten Controllerfunktionen
const {
  registerUser,
  loginUser,
  logoutUser,
  deleteUserAccount,
  activateAccount,
  resendActivationLink,
} = require("../controllers/authController");

// Import Middleware für Validierung und Authentifizierung
const {
  validateRegistrationData,
} = require("../middlewares/dataInputValidation.js");
const { isLoggedIn } = require("../middlewares/auth");

const authRouter = express.Router();

authRouter.use(express.json());

// Definition der Auth-Routen mit Middlewares und Controllern
authRouter
  .post("/register", validateRegistrationData, registerUser)
  .post("/login", loginUser)
  .get("/logout", isLoggedIn, logoutUser)
  .get("/deleteAccount/:userId?", isLoggedIn, deleteUserAccount)
  .get("/activate/:userId/:activationToken", activateAccount)
  .get("/activationLink/:email?", resendActivationLink);

module.exports = authRouter;
