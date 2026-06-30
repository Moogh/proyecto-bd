import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import cors from 'cors'

import lugaresRoutes from './routes/lugaresRoutes.js';
import loginRoutes from './routes/loginRoutes.js';
import upload from './middelwares/upload.js';

dotenv.config()
const app = express()

//Midleware
app.use(cors({
  origin: 'http://localhost:3000', // frontend
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  credentials: true
}))
app.use(express.json())

//Rutas
app.use('/lugares', lugaresRoutes)
app.use('/login', loginRoutes)
app.use("/uploads", express.static("uploads"));


const PORT = process.env.PORT || 3000

mongoose.connect(process.env.MONGO_DB_URI)
.then(()=> {
    console.log('DATABASE CONNECTED')
    app.listen(PORT, ()=> {
    console.log(`Servidor levantado en http://localhost:${PORT}`)
    })
})
.catch(error => console.error(error))
