require('dotenv').config();
const mongoose = require('mongoose');
const Database_url = process.env.DATABASE_CONNECTION;


const DataBase = mongoose.connect(Database_url ).then(() => {
     console.log('database connect sucessfully')
}).catch((err) => {
     console.log(`error ${err}`)
})