const express = require("express")
const app = express()
app.listen(8080, ()=>console.log("Server is running"))

app.get("/current-date", (req, res)=>{
    const date = new Date()
    const currentDate = date.toDateString()
    const response = {
        currentDate: currentDate
    }
    res.status(200).json(response)
})

app.get("/current-time", (req, res)=>{
    const date = new Date()
    const currentTime = date.toTimeString()
    const response = {
        currentTime: currentTime
    }
    res.status(200).json(response)
})
