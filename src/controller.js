const express = require("express")
const {User} = require("../models")
const app = express()
const port= 3000

app.use(express.json())

app.post("/usuarios",  async(req,res)=>{
    try{
        const usuario = await User.create(req.body)
        res.status(201).json(usuario)
    }catch(erro){
        res.status(500).json({error:erro.message})
    }
})

app.get("/usuarios/:id", async(req,res)=>{
    try{
        const id = req.params.id
        const usuario = await User.findByPk(id)
        res.json(usuario)
    }catch(erro){
        res.status(500).json({erro:erro.message})
    }
})

app.put("/usuarios/:id", async(req,res)=>{
    try{
        const id = req.params.id
        const usuario = await User.findByPk(id)
        await usuario.update(req.body)
        res.json(usuario)
    }catch(erro){
        res.json({erro:erro.message})
    }
})

app.delete("/usuarios/:id", async(req,res)=>{
    try{
        const id = req.params.id
        const usuario = await User.findByPk(id)
        await usuario.destroy()
        res.json(usuario)
    }catch(erro){
        res.status(500).json({erro:erro.message})
    }
})

app.listen(port, ()=>{
    console.log(`api rodando na porta ${port}`)
})