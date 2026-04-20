import { Schema, model, models } from "mongoose";
import bcrypt from "bcryptjs";
import { HydratedDocument } from "mongoose";

const userSchema = new Schema({
  name: {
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
        required: function () {
            return !this.googleId 
        }
    },

     googleId: {
        type: String,
        default: null
    },
  role: {
    type: String,
    enum: ['admin', 'user'],
    default: 'user'
  }
},{
  timestamps: true
});

userSchema.pre("save", async function (this: HydratedDocument<any>) {
  if (!this.isModified('password')) return;

  this.password = await bcrypt.hash(this.password, 10);
});

const UserModel = models.User || model('User', userSchema);
export default UserModel;