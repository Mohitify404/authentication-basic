const express=require('express');
const app=express();
const bcrypt=require('bcrypt');

const jwt=require("jsonwebtoken");


const usermodel=require('./models/user')
const path=require('path');
app.use(express.json())
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));
app.set('view engine' ,"ejs")

app.get("/",function(req,res){
res.render("index")
})


app.post("/create",async function(req,res){

const {username,email,password,age}=req.body;
// bcrypt.hash(password, 10, async function(err, hash) {
//     let createduser = await usermodel.create({
//         username,
//         email,
//         age,
//         password: hash
//     });
// });
let newpass = await bcrypt.hash(password, 10);

let createduser = await usermodel.create({
    username,
    email,
    age,
    password: newpass
});
const token=jwt.sign({email},"shhhhhhhh");
res.cookie("token",token);
res.send(createduser);

})


app.post('/logouot',function(req,res){
res.cookie("token","");
res.redirect("/")
})

app.post('/login',function(req,res)=)



app.listen((3000),function(){
    console.log("started");
})