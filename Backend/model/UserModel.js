import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import validator from 'validator'
const UserSchema = new mongoose.Schema({
  username:{
    type:String,
    required:true,
    trim:true,
  },
  email:{
    type:String,
    required: true,
    unique:true,
    validate:[validator.isEmail , "Please Provide a valid Email..!"]
  },
  password:{
    type:String,
    required:true,
  },

},{timestamps:true});



//Hash the password before saving to the database;
UserSchema.pre('save', async function(next){
  if(!this.isModified('password')) return next();
  const salt = await  bcrypt.genSalt(10)
  this.password = await  bcrypt.hash(this.password , salt);
});


//compare the hash password and the the entred password from the user in the login
UserSchema.methods.comparePassword = async function (entredPassword) {
  return await bcrypt.compare(entredPassword, this.password)
};

const User = mongoose.model('User', UserSchema);
export default User;