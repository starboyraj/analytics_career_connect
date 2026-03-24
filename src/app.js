// server setup 
const express = require("express")
const app = express()

// middleware 
app.use(express.json())

// route 
app.get("/", (req,res)=> {
    res.send("server running")
})


module.exports = app