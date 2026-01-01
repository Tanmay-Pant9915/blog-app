import mongoose from "mongoose";

const Schema = new mongoose.Schema({
    email:{
        type:String,
        required:true
    },
    date:{
        type:Date,
        default:Date.now()
    }
})

const emialModel = mongoose.models.emial || mongoose.model('email',Schema);

export default emialModel;