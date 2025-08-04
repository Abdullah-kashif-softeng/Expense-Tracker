import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";



export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ msg: "Not all fields have been entered" });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }
    const hashedPass = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPass
    });

    res.status(201).json({ msg: "User created successfully", user });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ msg: "Server error while signing up" });
  }
};

export const login=async (req,res)=>{
    try {
   const {email,password}=req.body;

   const user=await User.findOne({email});
   if(!user) return res.status(400).json({msg:"User does not exist"});
   const isMatch=await bcrypt.compare(password,user.password);
   if(!isMatch) return res.status(400).json({msg:"Incorrect email or password"});
   const token=jwt.sign({id:user._id,email:email},"$$##xxx##$$");
res.cookie("token", token, {
    httpOnly: true,
    secure: false, // set to true in production with HTTPS
    sameSite: "Lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
   res.status(200).json({msg:"Logged in successfully",user});
    }catch(err){
        console.error("Login error:", err);
        res.status(500).json({ msg: "Server error while logging in" });
    }
}
export const getUser=async(req,res)=>{
 try{
    const userID=req.user.id;
    const data=await User.findById({_id:userID});
    res.status(201).json({msg:data});
 }catch(err){
console.log(err);
res.status(500).json({msg:"Erro while getting data"});
 } 
}