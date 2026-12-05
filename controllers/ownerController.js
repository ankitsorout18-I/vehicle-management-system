const Owner = require("../models/Owner");
const createCrudController = require("./crudController");

module.exports = createCrudController(Owner);