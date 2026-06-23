const express = require("express");

const app = express();

app.use(express.json);

app.get("/", (req, res)=> {
    res.status(200).json("Página Inicial.")

})

app.listen(300, () =>{
    console.log("servidor rodando em: http://localhost:3000")
})