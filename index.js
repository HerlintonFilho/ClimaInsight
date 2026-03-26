const express = require('express');
const app = express();

var router = require("./routes/routes");

app.use('/', router); 

app.set('view engine', 'ejs'); 
app.set('views', './views'); 

app.listen(3000, function () { 
    console.log('Servidor rodando na porta 3000!'); 
});