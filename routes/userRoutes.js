const express = require("express");

const userController = require("../controllers/userController");

const route = express.Router();

route.post(`/create`, userController.CreateUser);
route.post(`/login`,userController.loginUser);
route.post(`/refreshtoken`,userController.refreshTokenGen)

module.exports = route;
