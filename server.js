const express = require("express");
require("dotenv").config();
const userRouter = require("./router/userRouter");
require("./db/connection");

const app = express();
const PORT = process.env.PORT

//middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));

//route
app.use("/api/user", userRouter);


app.listen(PORT,()=>{
    console.log(`Application started and listening on Port ${PORT}`)
})