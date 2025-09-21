require('dotenv').config();
const express = require('express');
const cors = require('cors');
const port = process.env.PORT;
const app = express();
const Database = require('./config/DbConnect.js')

app.use(cors());

app.listen(port , () => {
     console.log(`app is listen on ${port}`)
})

