const express = require('express');
const app = express()

app.get('/', (req, res) => {
    res.send("Welcome to writing dockerfile")
})


app.listen(3000, function() {
    console.log("App is listening on port 3000");
})