const express = require('express')
require('dotenv').config()
const mongoose = require('mongoose')
const User = require('./models/User')

const indexRouter = require('./routes/indexRoutes')

const app = express()

mongoose.connect(process.env.DATABASE_URL)
    .then(() => console.log('Database connected'))
    .catch(err => console.log(err))

app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.use('/', indexRouter)
// app.use('/api/v1/users', userRoutes)

// app.post('/api/v1/users', UserController.createUser)

const PORT = process.env.PORT || 5000;

app.listen(process.env.PORT || 5000, () => console.log(`Server running on port ${process.env.PORT}`))
    