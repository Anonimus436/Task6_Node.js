const express = require("express");
const router = express.Router();
const imauth = require("../middlewares/route.middleware");
const controllerproduct = require("../controllers/product.controller")

router.get("/:name" , [imauth("Laptop" , "Mouse" , "Keyboard")] , controllerproduct.getinfo) ;
module.exports = router ;