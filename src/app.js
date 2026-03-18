const express=require("express"); //we create the server
const noteModel=require("./models/note.model")
const app=express(); //now we create the instance of server
app.use(express.json()) 

//post api is used to create the note 
app.post("/notes",async(req,res)=>{
    const data=req.body;
    await noteModel.create({
        title:data.title,
        discription:data.discription

    })
    res.status(201).json({
        "message":"data is created"
    })
}) 
//get spi means find
app.get('/notes',async(req,res) =>{
    const note =await noteModel.find()
    res.status(200).json({
        "message":"here is your data",
        notes:note
    })

})

//to delete 
app.delete("/notes/:id",async(req,res)=>{
    const id=req.params.id;
    await noteModel.findOneAndDelete({
        _id:id
    })
    res.status(200).json({
        "message":"id is deleted"
    })
})

//to update the data 
app.patch("/notes/:id",async(req,res)=>{
   const id= req.params.id
   const discription=req.body.discription
  await noteModel.findOneAndUpdate({ _id:id},{discription:discription})
  res.status(200).json({
    "message":"updated now",
    notes:notes
  })
})


















module.exports=app; //export the instance of server
