// Databse ka schema define krenge ki hme kya kya data apne databse me store krana hai 

import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    senderId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    receiverId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    message:{
        type: String,
        required: true
    }
}, {timestamps: true});
// timestamps se createdAt and updatedAt ka field apne aap create ho jata hai and hum mesaage bhejte waqt itme utha payenge yha se


// Message schema ka ek model bna rhe hai uska name Message rkh rhe hai
const Message = mongoose.model("Message", messageSchema);

export default Message; 