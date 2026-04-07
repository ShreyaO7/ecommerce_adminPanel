import { model, Schema, models } from "mongoose";


const productSchema= new Schema({
title:{
  type: String,
  required: true,

},
description:{
  type: String,
},

price:{
  type: Number,
  required: true,
 
},
quantity:{
  type: Number,
  required: true,
},
discount:{
    type: Number,
   
},

image:{
  type: String,
  required: true,
   
},
slug:{
  type: String,
}

},{
  timestamps: true
});
 productSchema.pre('save', function () {  // don't mix async with next()
  this.slug = this.title
    .toLowerCase()
    .replace(/\s+/g, '-');
});
const ProductModel = models.ProductModel || model("ProductModel", productSchema);

export default ProductModel;