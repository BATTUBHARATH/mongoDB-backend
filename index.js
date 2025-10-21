const express = require("express")
const dotEnv = require("dotenv")
const mongoose = require("mongoose")
const bodyParser = require("body-parser")
const userRouter = require("./router/userRouter")
const cors = require('cors')

dotEnv.config()
const app = express()
app.use(bodyParser.json())
app.use(cors())

const PORT = process.env.PORT || 3000


mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log("Mongodb is connected successfully")
    })
    .catch((err) => {
        console.log("Mongodb connection failed", err)
    })

app.use('/newuser', userRouter)

app.listen(PORT, () => {
    console.log(`server is runnig on Port ${PORT}`)
})