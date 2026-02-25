import { model, Schema, models } from "mongoose";


const productSchema= new Schema({
productName:{
  type: String,
  required: true,

},
productDescription:{
  type: String,
  required: true,
 
},
productPrice:{
  type: Number,
  required: true,
 
},
discount:{
    type: Number,
    required: true,
},

Image:{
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
  this.slug = this.productName
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');
});
const ProductModel = models.ProductModel || model("ProductModel", productSchema);

export default ProductModel;