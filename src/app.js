const express = require("express")
const {User} = require("../models")
const app = express()
const port = 3000

app.use(express.json())


app.post("/usuario", async(req, res)=>{
    try{
        const usuario = await User.create(req.body)
        res.status(201).json(usuario)
    }catch(erro){
        console.log(erro)
    }
})

app.get("/usuario", async (req,res)=>{
    try{
        const usuario = await User.findAll()
        res.json(usuario)
    }catch(erro){
        console.log(erro)
    }
})

app.put("/usuario/:id", async (req,res)=>{
    try{
       const usuario = await User.findByPk(req.params.id)
       await usuario.update(req.body)
       res.json(usuario)
    }catch(erro){
        console.log(erro)
    }
})

app.delete("/usuario/:id", async (req,res)=>{
    try{
        const usuario = await User.findByPk(req.params.id)
        await usuario.destroy()
        res.json(usuario)
    }catch(erro){
        console.log(erro)
    }
})

app.listen(port, ()=>{
    console.log(`servidor na porta ${port}`)
})