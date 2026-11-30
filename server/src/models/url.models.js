import mongoose from 'mongoose'
const userSchema=new mongoose.Schema({
    originalUrl:{
        type:String,
        trim:true,
        required:true
    },
    shortCode:{
        type:String,
        unique:true,
        required:true
    },
    clicks:{
        type:Number,
        min:0,
        default:0
    }},
{
    timestamps:true
});
const urlModel=mongoose.model("urlshort",userSchema);
export default urlModel;
    