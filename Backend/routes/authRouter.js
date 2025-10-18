import User from "./models/UserModel.js";
import express from 'express';
const router  = express.Router();


//Register User
router.post('/register' , async(req,res,next)=>{
  try {
    const {username, email, password} = req.body || {};
    //check if any feild is missing
    if(!username || !email || !password){
      res.status(401);
      throw new Error("All feilds are required!");
    };

    //check if the user already exists
    const existingUser = await User.findOne({email});
    if(existingUser){
      res.status(401);
      throw new Error("ooops! User already Exits!");
    }

    //then create the user
    const user = await User.create({username, email, password});
    res.status(201).json({
      message : "User Created Succesfully🎉🚀",
      user:{
        id : user._id,
        name: user.name,
        email: user.email
      }
    })
    
  } catch (err) {
    console.log(`Error while registering User: ${err}`);
  }
})
export default router;