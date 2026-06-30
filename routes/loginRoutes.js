import express from 'express'
import Login from '../model/loginModel.js'
const router = express.Router()


// Obtener todos los usuarios  -----------------------------------------------------
router.get('/', async (req, res) => {
    try{
        const login = await Login.find()
        res.status(200).json(login)
        console.log('OBTENIENDO TODOS LOS USUARIOS')
    } catch (error) {
        console.error(error)
    }
})

// actualizar preferencias con usuario y contraseña -----------------------------------------------------
router.patch('/update', async (req, res) => {
  try {
    const { correo, contraseña, preferences } = req.body;

    const updated = await Login.findOneAndUpdate(
      { correo, contraseña },
      { $set: { preferences } },
      { returnDocument: 'after' }
    );

    if (!updated) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }
    console.log('ACTUALIZANDO PREFERENCIAS')
    res.json({
      mensaje: 'Actualizado correctamente',
      usuario: updated
    });

  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar' });
  }
});

// Obtener un usuario por id -----------------------------------------------------
router.get('/:id', async (req, res) => {
    try {
        const id = req.params.id
        const login = await Login.findById(id)
        console.log(login)
        if(!login) return res.status(404).json({error: 'Usuario no encontrado'})
        res.status(200).json(login)
    } catch(error) {
        console.error(error)
    }
    console.log('Obtener usuario por id')
})

// Actualizar la opción de preferencias -----------------------------------------------------
router.patch('/:id', async (req, res) => {
  try {
    const { preferences } = req.body;

    const updated = await Login.findByIdAndUpdate(
      req.params.id,
      { $set: { preferences: preferences } },
      { new: true } // devuelve el documento actualizado
    );

    if (!updated) {
      return res.status(404).json({ mensaje: 'No encontrado' });
    }

    res.json({
      mensaje: 'Preferences actualizados correctamente',
      lugar: updated
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar' });
  }
});



router.post("/ingreso", async (req, res) => {
  try {
    const { correo, contraseña } = req.body;

    const user = await Login.findOne({ correo, contraseña });

    if (!user) {
      return res.status(401).json({
        message: "Credenciales incorrectas",
      });
    }

    return res.json({
      message: "Login exitoso",
      user,
    });
    console.log('Login')
  } catch (error) {
    return res.status(500).json({
      message: "Error del servidor",
    });
  }
});

router.post("/registro", async (req, res) => {
  try {
    const { usuario, correo, contraseña } = req.body;

    if (!usuario || !correo || !contraseña) {
      return res.status(400).json({
        message: "Todos los campos son obligatorios"
      });
    }

    const existeUsuario = await Login.findOne({correo });

    if (existeUsuario) {
      return res.status(409).json({
        message: "El correo ya está registrado"
      });
    }

    const nuevoUsuario = new Login({
      usuario,
      correo,
      contraseña,
      preferences: {}
    });

    await nuevoUsuario.save();

    return res.status(201).json({
      message: "Usuario registrado correctamente",
      usuario: nuevoUsuario
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Error del servidor"
    });
  }
});

router.post('/preferences', async (req, res) => {
  try {
    const { correo, contraseña } = req.body;

    const login = await Login.findOne({ correo, contraseña });

    if (!login) {
      return res.status(401).json({
        message: "Credenciales incorrectas"
      });
    }

    return res.status(200).json({
      preferences: login.preferences
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Error del servidor"
    });
  }
});

export default router