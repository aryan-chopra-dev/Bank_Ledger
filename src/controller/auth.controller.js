const userModel = require("../models/user.models");
const jwt = require("jsonwebtoken");
// Import the email services (adjust the path to match your project structure)
const { sendRegistrationEmail } = require("../services/email.service"); 

/**
 * - POST /api/auth/register
 * - POST /api/auth/controller
 */
async function userRegisterController(req, res) {
    try {
        const { email, password, username } = req.body;
        const isExists = await userModel.findOne({ email });
        
        if (isExists) {
            return res.status(422).json({
                message: "User already exists with email",
                status: "failed"
            });
        }
        
        const user = await userModel.create({
            email, password, username
        });

        // Trigger the welcome email in the background asynchronously
        // so it doesn't delay the API response time
        sendRegistrationEmail(user.email, user.username).catch((err) => {
            console.error("Failed to send welcome email:", err);
        });

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '5d' });

        res.cookie("token", token);
        return res.status(201).json({
            user: {
                _id: user._id,
                email: user.email,
                username: user.username
            }, 
            token
        });
    } catch (error) {
        console.error("Registration error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

/*
* -User Login Controller 
* -POST /api/auth/login
*/
async function userLoginController(req, res) {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email }).select("+password");

        if (!user) {
            return res.status(401).json({
                message: "Email INVALID"
            });
        }

        const isValidPassword = await user.comparePassword(password);
        if (!isValidPassword) {
            return res.status(401).json({
                message: "Password INVALID"
            });
        }

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '5d' });

        res.cookie("token", token);
        console.log("User Logged In Successfully");
        
        return res.status(200).json({ // Changed status code to 200 for successful login
            user: {
                _id: user._id,
                email: user.email,
                username: user.username
            }, 
            token
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}


async function userLogoutController(req, res) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[ 1 ]

    if (!token) {
        return res.status(200).json({
            message: "User logged out successfully"
        })
    }



    await tokenBlackListModel.create({
        token: token
    })

    res.clearCookie("token")

    res.status(200).json({
        message: "User logged out successfully"
    })
}

module.exports = { 
    userRegisterController, 
    userLoginController,
    userLogoutController
}
