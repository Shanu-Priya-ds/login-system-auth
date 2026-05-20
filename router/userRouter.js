const express = require("express");
const router = express.Router();
const User = require("../modal/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post("/register", async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const validationError = validateMandatoryFields(username, email, password );
        if(validationError){
             return res.status(400).json({"error": validationError});
        }

        const user = await User.findOne({ "email": email })
        if (user != null) {
            return res.status(400).json({
                "error": `${email} already exists.`
            })
        }
        const createdUser = await User.create({
            "username": username,
            "email": email,
            "password": password
        });
        console.log("User created successfully");

        res.status(201).json({
            "username": createdUser.username,
            "email": createdUser.email
        });
    } catch (error) {
        console.error(`Failed to register user ${username}`,error);
        res.status(500).json({"error":`Failed to register user ${username}.`})
    }
})


function validateMandatoryFields(username, email, password){
    if(!username || !email || !password){
        return "Required fields are missing."
    }
    if(password.length < 8){
         return "Password must be at least 8 characters";
    }
}

router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ "email": email });
        if (user == null || user.length ==0) {
            return res.status(404).json({ "error": `Invalid username or password` })
        }

        //compare the password with hashed password
        const isValidPswd = await bcrypt.compare(password, user.password);
        if (isValidPswd) {
            //generate jwt token and send it in response
            const payload = {
                username: user.username,
                _id: user._id,
            }
            const jwtToken = jwt.sign(payload, process.env.JWT_SECRET, {
                expiresIn: "1h"
            });
            console.log("Jwt Token", jwtToken);
            return res.json({
                username: user.username,
                _id: user._id,
                jwtToken: jwtToken,
            })
        } else {
            return res.status(404).json({ "error": `Invalid username or password` });
        }
    } catch (error) {
        console.error(`Failed to login user ${email}`,error);
        res.status(500).json({"error":`Invalid username or password`})
    }
    
})

module.exports = router;