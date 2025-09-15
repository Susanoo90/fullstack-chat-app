import mongoose from "mongoose";

const messageSchema= new mongoose.Schema(
{
senderId:{
type: mongoose.Schema.Types.ObjectId,
ref: "User",
required: true,
},
receiverId:{
type: mongoose.Schema.Types.ObjectId,
ref: "User",
required: true,
},
text:{
    type: String,
},
image:{
    type: String,
},
},
{timestamps:true } // so that we cam create message route for the web page
);

const Message = mongoose.model("Message", messageSchema);

export default Message;
