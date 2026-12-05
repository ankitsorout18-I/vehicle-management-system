const Vehicle = require("../models/Vehicle");
const createCrudController = require("./crudController");

module.exports = createCrudController(Vehicle, "owner");