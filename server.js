// const express=require('express');
// const app=express();
// app.get("/about",(req,res)=>{
// res.send("about page");
// })
// app.listen(3001);
//"mongodb+srv://himanshigoyal:himanshi%40123@cluster0.lknn1wl.mongodb.net/"
const app=require("./src/app");
const connectDb=require("./src/db/db")
connectDb();
app.listen(3000,()=>{
    console.log("server start at port no 3000");
})