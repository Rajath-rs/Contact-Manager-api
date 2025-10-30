const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    username:{
        type:String,
        required:[true, "Please add a username"],
        unique:true,    
    },
    email:{
        type:String,
        required:[true, "Please add an email"],
        unique:[true,"email already exists"],
    },
    password:{
        type:String,
        required:[true, "Please add the user password"],
    },
},
 {
    timestamps:true,
 }
);

module.exports= mongoose.model("User", userSchema);