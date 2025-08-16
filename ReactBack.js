import express from "express"

fetch('characters.json')
    .then(res => {
        if(res.ok){
            throw new Error("Json loading failed")
        }
        return res.json() 
    })
    .then(data => {
        return data
    })

    const app = express();
    const port = 8080;

    app.get("/characters.json" , async(req,res) => {
        res.sendFile()
            
    })



