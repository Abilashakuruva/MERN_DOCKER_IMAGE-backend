const express=require('express');
const mongoose=require("mongoose");
const dotEnv=require("dotenv");
const empRoute=require("./routes/empRoutes");
const bodyParser=require("body-parser");
const cors=require("cors");

dotEnv.config()
const PORT=5005;
const app=express()
app.use(bodyParser.json())
app.use(cors())


mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB Connected successfully! ")
})
.catch(()=>{
    console.log(console.error);
    
})

app.use('/api',empRoute)

app.listen(PORT,"0.0.0.0",()=>{
    console.log(`Server started and running ${PORT}`)
})

app.use('/home',(req,res)=>{
    res.send("<h1>Welcome to Docker+Mern")
})