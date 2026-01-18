const { Router } = require("express");
const authController = require("../controller/auth.controller");
const userValidator = require("../utils/user.validator");
const loginValidator = require("../utils/login.validator");


const authRouter = Router();

authRouter.post("/register", userValidator, authController.REGISTER);
authRouter.post("/login", loginValidator, authController.LOGIN);

module.exports = authRouter;