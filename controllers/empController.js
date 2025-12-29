const Employee=require("../models/Employee");

exports.createEmployee=async(req,res)=>{
    const{empName,empDepartment}=req.body
    const addEmp=new Employee({empName,empDepartment})
    await addEmp.save()
    res.status(201).json(addEmp)
}

exports.getAllEmployees=async(req,res)=>{
    const empRecords=await Employee.find()
    res.status(201).json(empRecords)
}