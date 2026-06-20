import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,  /// email can not be empty
        lowercase: true,
        trim: true,
        unique: true
    },
    password:{
         type: String,
        required: true  
    }
}, {timestamps: true});


export  default mongoose.model("User", userSchema);