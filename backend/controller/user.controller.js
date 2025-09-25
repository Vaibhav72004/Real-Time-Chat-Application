// Ye users ke data ko database me add krega

import User from "../models/user.model.js";
// Password ko hash krne ke liye bcryptjs use krenge
import bcrypt from "bcryptjs";
// JWT token generate krne ke liye id chaiye hogi user ki
import createTokenAndSaveCookie from "../jwt/generateToken.js";


// User ka information databse me save
export const signup = async (req, res) => {
    const { fullname, email, password, confirmPassword } = req.body;
    try {
        if (password !== confirmPassword) {
            // $00 matlab error
            return res.status(400).json({ error: "Passwords do not match" });
        }

        const user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({ error: "User already exists" });
        }
        // Password ko hash krna
        const hashPassword = await bcrypt.hash(password, 10);



        const newUser = new User({
            fullname,
            email,
            password: hashPassword,
        });
        await newUser.save();
        if (newUser) {
            createTokenAndSaveCookie(newUser._id, res);
            // Postman me ab response dikhega and new user ki details bhi
            res.status(201).json({
                message: "User created successfully",
                user: {
                    fullname: newUser.fullname,
                    email: newUser.email,
                    _id: newUser._id,
                },
            });
        }
    }
    catch (error) {
        console.log(error);
        // 500 stands for internal server error
        res.status(500).json({ error: "Internal server error" });
    }
};

// Ab controller add krenege login functionality ka bhi
// Export krna hoga kyuki humne route ko anaother file me define kra hai

export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        // User ko email se dhundh rhe hai databse me ki user pehle se exist to nhi krta
        const user = await User.findOne({ email });
        // Password to encrypt krke database me store kra tha n
        const isMatch = await bcrypt.compare(password, user.password);
        if (!user || !isMatch) {
            return res.status(400).json({ error: "Invalid user credentail" });
        }
        createTokenAndSaveCookie(user._id, res);
        res.status(201).json({
            message: "User logged in successfully",
            user: {
                fullname: user.fullname,
                email: user.email,
                _id: user._id,
            },
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal server error" });
    }
};


// logout krne ke liye cokkie me jo token store kiya hai use remove kr denge bas
export const logout = (req, res) => {
    try {
        res.clearCookie("jwt");
        res.status(201).json({ message: "User logged out successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// Sabhi users jo databse me hai use get krega
export const allUsers = async(req, res) => {
    try{
        const loggedInUser = req.user._id;
        // Password and jo user logged in hai wo show nhi hoga
        const filteredUsers = await User.find({ _id: { $ne: loggedInUser }}).select("-password");
        res.status(201).json(filteredUsers);
    } catch(error){
        console.log("Error in all user controller: " + error);
    }
};