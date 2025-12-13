const {v4:uuidv4}=require('uuid')
const User = require("../models/user")
const { setUser } = require("../service/auth")


async function handleUserSignUp(req,res){
    const {name,email,password}=req.body;
    console.log('Received data:', req.body);
    console.log('Name:', name, 'Email:', email, 'Password:', password);
    
    if(!name || !email || !password){
        return res.status(400).send('All fields are required');
    }
    
    await User.create({
        name,
        email,
        password
    });
    return res.redirect("/");
}





async function handleUserLogin(req,res){
    const {email,password}=req.body;
    const user =await User.findOne({email,password})
    if(!user)
        return res.render("login",{
    error:"Invalid Username or password"
    })

    const sessionId=uuidv4();
    setUser(sessionId,user)
    res.cookie('uid',sessionId)
    return res.redirect("/");
}
  

module.exports={handleUserSignUp,handleUserLogin};