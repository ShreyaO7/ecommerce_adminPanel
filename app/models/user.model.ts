import { Schema, model, models } from "mongoose";
import bcrypt from "bcryptjs";


const userSchema = new Schema({
  fullname: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['admin', 'user'],
    default: 'user'
  }
},{
  timestamps: true
});

userSchema.pre("save", async function (next: any) {
  try {
    if (!this.isModified('password'))  return 
    this.password = await bcrypt.hash(this.password, 10);
    
  } catch (error) {
  
  }
});

const UserModel = models.User || model('User', userSchema);
export default UserModel;