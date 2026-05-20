const express = require("express");
const router =  express.Router();
const User = require("../modal/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post("/register", async (req, res)=>{
    const {username, email, password} = req.body;
    const user = await User.findOne({"email": email})
    if(user!=null){
        return res.status(400).json({
            "error" : `${email} already exists.`
        })
    }
    //hash the password using bcrypt
    const hashedPswd = await bcrypt.hash(password,12);

    const createdUser= await User.create({
        "username" : createdUser.username,
        "email" : createdUser.email,
        "password": hashedPswd
    });
    console.log("User created successfully");

    res.status(201).json({
        "username" : createdUser.username,
        "email" : createdUser.email
    });
})

router.post("/login",async(req, res)=>{
    const {email, password} = req.body;
    const user = await User.findOne({"email":email});
    if(user==null){
        return res.status(404).json({"error":`Invalid username or password`})
    }

    //compare the password with hashed password
    const isValidPswd= await bcrypt.compare(password, user.password);
    if(isValidPswd){
        //generate jwt token and send it in response
        const payload = {
            username:user.username,
            _id: user._id,
        }
        const jwtToken = jwt.sign(payload, user.password, {
            expiresIn:"1h"
        });
        console.log("Jwt Token", jwtToken);
        return res.json({
            username: user.username,
            id: user.id,
            jwtToken: jwtToken,
        })
    }else{
        return res.status(404).json({"error":`Invalid username or password`});
    }
})

module.exports = router;