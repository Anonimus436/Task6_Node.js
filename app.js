require('dotenv').config();
const express = require("express");
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended : true})) ;
const morgan = require("morgan");
app.use(morgan("dev"));


app.use("/products" , require("./src/routes/product.routes"));
app.use("/check" , require("./src/routes/middlewarget"));

const Port = process.env.Portnumber ;
app.listen(Port , ()=>{
    console.log("Server is running successfully on port :" , Port)
});