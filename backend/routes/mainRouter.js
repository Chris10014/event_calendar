"use strict";

const express = require('express');
const mainRouter = express.Router();

const countryRouter = require("./countryRouter");
// const teamRouter = require("./teamRouter");
// const userRouter = require("./userRouter");
// const roleRouter = require("./roleRouter");
// const authRouter = require("./authRouter");
// const sportRouter = require("./sportRouter");
// const sportEventRouter = require("./sportEventRouter");
// const eventDateRouter = require("./eventDateRouter");
// const raceRouter = require("./raceRouter");
// const courseRouter = require("./courseRouter");
// const sendMailRouter = require("./sendMailRouter");

// Router an Pfade binden
mainRouter.use('/countries', countryRouter);
// mainRouter.use('/teams', teamRouter);
// mainRouter.use('/users', userRouter);
// mainRouter.use('/roles', roleRouter);
// mainRouter.use('/auth', authRouter);
// mainRouter.use('/sports', sportRouter);
// mainRouter.use('/sport-events', sportEventRouter);
// mainRouter.use('/event-dates', eventDateRouter);
// mainRouter.use('/races', raceRouter);
// mainRouter.use('/courses', courseRouter);
// mainRouter.use('/send-mail', sendMailRouter);

module.exports = mainRouter;
