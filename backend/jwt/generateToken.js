import jwt from "jsonwebtoken";

const createTokenAndSaveCookie = (userId, res) => {
    // Token generate krwaenge ab
    // IS token ka istemaal krke hum user ko authenticate kr payenge user ka frontend me
    const token = jwt.sign({userId}, process.env.JWT_TOKEN,{
        expiresIn: "10d"  // token 10 din ke liye valid hoga
    });
    // Ab is token ko cookie me save krna hai
    // secure: true ka matlab hai ki ye cookie sirf https me hi jayegi
    // sameSite: "strict" ka matlab hai ki ye cookie sirf same site requests me hi jayegi

    res.cookie("jwt", token, {
        httpOnly: true,
        secure: false, // true kr dena production me
        sameSite: "strict", // crf attack se bachaav ke liye
    });
};

export default createTokenAndSaveCookie;
