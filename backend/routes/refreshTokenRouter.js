const express = require("express");
const refreshTokenController = require("../controllers/refreshTokenController");

const refreshTokenRouter = express.Router();

// JSON Body Parser Middleware (falls für Refresh-Token nicht zwingend nötig, kann entfallen)
refreshTokenRouter.use(express.json());

/**
 * GET /api/v1/refresh
 * Endpoint zum Erneuern des Access-Tokens via Refresh-Token Cookie
 */
refreshTokenRouter.get(
  "/api/v1/refresh",
  refreshTokenController.handleRefreshToken
);

module.exports = refreshTokenRouter;
