import mongoose from 'mongoose'

// Schema

const loginSchema = new mongoose.Schema({
    usuario: {
        type: String,
        required: true
    },
    correo: {
        type: String,
        required: true
    },
    contraseña: {
        type: String,
        required: true
    },
    preferences: {
        type: Object,
        default: {},
        required: true
    }
})

const Login = new mongoose.model('Login_check', loginSchema)

export default Login    