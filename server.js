// server start 
const app = require("./src/app.js")
const connectDB = require("./src/config/db.js")

// DB connect
connectDB()

app.listen(6000, ()=> {
    console.log(`Server running on port 6000`)
})
