"use strict";

const express = require("express");
const teamController = require("../controllers/teamController");
const { isLoggedIn, isTeamCaptain } = require("../middlewares/auth");
const {
  isAllowedToHandleTeamsById,
} = require("../middlewares/accessControls/teamsResource");

const teamRouter = express.Router();

teamRouter.use(express.json());

// Collection-Routen
teamRouter
  .route("/")
  .get(teamController.getAllTeams)
  .post(isLoggedIn, teamController.createTeam)
  .put(isLoggedIn, (req, res) =>
    res.status(403).send("PUT operation not supported on /teams")
  )
  .delete(isLoggedIn, (req, res) =>
    res.status(403).send("DELETE operation not supported on /teams")
  );

// Einzel-Routen
teamRouter
  .route("/:teamId")
  .get(teamController.getTeamById)
  .post(isLoggedIn, (req, res) =>
    res.status(403).send("POST operation not supported on /teams/:teamId")
  )
  .put(
    isLoggedIn,
    isAllowedToHandleTeamsById("update"),
    teamController.updateTeamById
  )
  .delete(
    isLoggedIn,
    isAllowedToHandleTeamsById("delete"),
    teamController.deleteTeamById
  );

// Spezielle Funktionen, Pfade ohne /api/v1 im Router, mit Basis-Pfad in mainRouter
teamRouter.get(
  "/addMember/:teamId/:userId",
  isLoggedIn,
  isTeamCaptain,
  teamController.addMemberToTeam
);
teamRouter.get(
  "/removeMember/:teamId/:userId",
  isLoggedIn,
  isTeamCaptain,
  teamController.removeMemberFromTeam
);
teamRouter.get(
  "/askForAdmission/:teamId/:userId",
  isLoggedIn,
  teamController.askForTeamAdmission
);
teamRouter.get(
  "/confirmAdmission/:teamId/:userId",
  teamController.confirmTeamAdmission
);
teamRouter.get(
  "/rejectAdmission/:teamId/:userId",
  teamController.rejectTeamAdmission
);

module.exports = teamRouter;
