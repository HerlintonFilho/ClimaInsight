var express = require('express'); 

var router = express.Router(); 
const weatherController = require("../controller/main"); 

router.get('/', weatherController.home); 
router.get('/weather', weatherController.wheather); 

module.exports = router;