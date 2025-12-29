
const express=require('express')
const route=express.Router()

const empController=require("../controllers/empController");


route.post("/add_emp",empController.createEmployee);
route.get("/all_emp",empController.getAllEmployees);

module.exports=route