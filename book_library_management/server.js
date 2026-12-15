const express = require('express')

const mongoose = require('mongoose')

const dotenv = require('dotenv')

const bookRoutes = require('./routes/bookRoutes')

dotenv.config()

const app = express()

app.use(express.json())

app.use('/books', bookRoutes)

mongoose
    .connect(process.env.MONGODB_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        useCreateIndex: true,
    })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('DB error:', err.message))

if (require.main === module) {
    app.listen(3000, () => console.log('Server running on port 3000'))
}

module.exports = app