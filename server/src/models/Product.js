const mongoose=require('mongoose');
const productSchema=new mongoose.Schema({name:{type:String,required:true},category:{type:String,required:true},price:{type:Number,required:true,min:0},mrp:{type:Number,min:0},unit:String,image:String,description:String,stock:{type:Number,default:100,min:0},featured:Boolean,badge:String},{timestamps:true});
module.exports=mongoose.model('Product',productSchema);
