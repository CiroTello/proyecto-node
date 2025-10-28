const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authController = {

  // REGISTER - Registrar nuevo usuario
  register: async (req, res) => {
    try {
      const { nombre, email, password, edad } = req.body;

      // Verificar si el usuario ya existe
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'El email ya está registrado'
        });
      }

      // Crear nuevo usuario
      const user = new User({
        nombre,
        email,
        password,
        edad
      });

      await user.save();

      // Generar token
      const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
      );

      res.status(201).json({
        success: true,
        message: 'Usuario registrado exitosamente',
        data: {
          user: {
            id: user._id,
            nombre: user.nombre,
            email: user.email,
            edad: user.edad,
            activo: user.activo
          },
          token
        }
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: 'Error al registrar usuario',
        error: error.message
      });
    }
  },

  // LOGIN - Iniciar sesión
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      // Validar que se envíen email y password
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Por favor proporciona email y contraseña'
        });
      }

      // Buscar usuario y incluir password
      const user = await User.findOne({ email }).select('+password');

      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Credenciales inválidas'
        });
      }

      // Verificar si el usuario está activo
      if (!user.activo) {
        return res.status(401).json({
          success: false,
          message: 'Usuario desactivado. Contacta al administrador'
        });
      }

      // Comparar contraseña
      const isPasswordValid = await user.comparePassword(password);

      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Credenciales inválidas'
        });
      }

      // Generar token
      const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
      );

      res.status(200).json({
        success: true,
        message: 'Login exitoso',
        data: {
          user: {
            id: user._id,
            nombre: user.nombre,
            email: user.email,
            edad: user.edad,
            activo: user.activo
          },
          token
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al iniciar sesión',
        error: error.message
      });
    }
  },

  // GET ME - Obtener usuario actual
  getMe: async (req, res) => {
    try {
      res.status(200).json({
        success: true,
        data: req.user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener usuario',
        error: error.message
      });
    }
  }
};

module.exports = authController;
