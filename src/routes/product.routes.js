const express = require("express");
const router = express.Router();
const controllerproduct = require("../controllers/product.controller") ;

router.get("/"  , controllerproduct.getAllProduct ) ;

router.get("/:id" , controllerproduct.getSpecificProduct ) ;

router.post("/" , controllerproduct.AddNewProduct ) ;

router.delete("/:id" , controllerproduct.DeleteSpecificProduct );

router.put("/:id" , controllerproduct.EditSpecificProduct ) ;

module.exports = router ;