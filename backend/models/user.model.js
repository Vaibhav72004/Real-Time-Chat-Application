import mongoose from "mongoose"; 
// USer ka information le rhe hai taki use hum databse me store kr ske

const userSchema = new mongoose.Schema({
    fullname:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    password:{
        type: String,
        required: true,
    },
    confirmPassword:{
        type: String,
    }
}, {timestamps: true})  
// timestamps se createdAt aur updatedAt fields apne aap add ho jate hain.

const User = mongoose.model("User", userSchema);
export default User;


