const express = require('express');
const connectMongo = require('./db/db');
const routes = require('./routes/movieRoutes');


const cors = require('cors');
const app = express()

connectMongo()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


app.use('/movie',routes)



app.listen(4000, () => {
    console.log('server is running....');

})