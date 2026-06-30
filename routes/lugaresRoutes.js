import express from 'express'
import Lugar from '../model/lugarModel.js'

const router = express.Router()

// Obtener todos los lugares
router.get('/', async (req, res) => {
    try{
        const lugares = await Lugar.find()
        res.status(200).json(lugares)
        console.log('OBTENIENDO TODOS LOS LUGARES')
    } catch (error) {
        console.error(error)
    }
})

// Obtener una lugar por id
router.get('/:id', async (req, res) => {
    try {
        const id = req.params.id
        const lugar = await Lugar.findById(id)
        console.log(lugar)
        if(!lugar) return res.status(404).json({error: 'Lugar no encontrado'})
        res.status(200).json(lugar)
    } catch(error) {
        console.error(error)
    }
    console.log('Obtener lugar por id')
})

// Crear una lugar
router.post('/', async (req, res) => {
    try{
        const {name, description, images, city, features} = req.body
        const newLugar = new Lugar({name, description, images, city, features})
        
        const savedLugar = await newLugar.save()
        res.status(201).json({mensaje: 'Lugar creado correctamente', lugar: savedLugar})
        console.log('Creando una lugar')
    }catch (error) {
        console.error(error)
    }
})


export default router