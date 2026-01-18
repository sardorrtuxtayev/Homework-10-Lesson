const { Router } = require("express");
const todosController = require("../controller/todos.controller");
const todosValidator = require("../utils/todos.validator");

const todosRouter = Router();



todosRouter.post("/create", todosValidator, todosController.CREATE_TODO);


todosRouter.get("/all", todosController.GET_ALL_TODOS);

todosRouter.route("/:id")
.put(todosController.UPDATE_TODO)
.delete(todosController.DELETE_TODO)
.get(todosController.GET_TODO);


module.exports = todosRouter;