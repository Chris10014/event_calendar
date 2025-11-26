const express = require("express");
const refreshTokenController = require("../controllers/refreshTokenController");

const refreshTokenRouter = express.Router();
refreshTokenRouter.use(express.json());

/**
 * GET /api/v1/refresh – Endpoint zum Erneuern des Access-Tokens via Refresh-Token Cookie.
 */
refreshTokenRouter.get("/refresh", refreshTokenController.handleRefreshToken);

module.exports = refreshTokenRouter;
