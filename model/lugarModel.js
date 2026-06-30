import mongoose from 'mongoose'

// Schema

const lugarSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    images: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    features: {
        type: Object,
        required: true
    }
})

const Lugar = new mongoose.model('Lugar', lugarSchema)

export default Lugar