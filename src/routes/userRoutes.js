const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middlewares/auth');

// Todas las rutas de usuarios requieren autenticación
router.post('/users', auth, userController.createUser);
router.get('/users', auth, userController.getAllUsers);
router.get('/users/:id', auth, userController.getUserById);
router.put('/users/:id', auth, userController.updateUser);
router.delete('/users/:id', auth, userController.deleteUser);
router.patch('/users/:id/deactivate', auth, userController.deactivateUser);

module.exports = router;