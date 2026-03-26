const axios = require('axios');

const API_KEY = "API_KEY";

exports.home = function (req, res) {
    res.render("index");
}

exports.wheather = async function (req, res) {
    try {
        const city = req.query.city;
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
        
        const response = await axios.get(url);
        const weather = {
            city: response.data.name, 
            temp: response.data.main.temp, 
            humidity: response.data.main.humidity, 
            description: response.data.weather[0].description, 
            wind: response.data.wind.speed,
            country: response.data.sys.country};

        res.render("result", { weather });
    } catch (error) {
        res.send("Erro ao buscar dados do clima para a cidade: " + req.body.city + ". Verifique se o nome da cidade está correto." + " Detalhes do erro: " + error.message);
    }

};