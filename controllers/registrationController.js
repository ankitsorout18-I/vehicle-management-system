const Registration = require("../models/Registration");
const createCrudController = require("./crudController");

module.exports = createCrudController(Registration, "vehicle");