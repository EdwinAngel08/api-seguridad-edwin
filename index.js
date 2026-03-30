require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

// Middleware de autenticación
function validarToken(req, res, next) {
    const token = req.headers['authorization'];

    if (token === process.env.TOKEN_SECRET) {
        next();
    } else {
        return res.status(401).json({
            success: false,
            mensaje: "Token inválido"
        });
    }
}

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ mensaje: "API funcionando correctamente" });
});

// Reto 2 - Validaciones
app.post('/usuarios', (req, res) => {
    const { nombre, edad } = req.body;

    if (!nombre || !edad) {
        return res.status(400).json({
            success: false,
            mensaje: "Todos los campos son obligatorios"
        });
    }

    if (typeof edad !== 'number') {
        return res.status(400).json({
            success: false,
            mensaje: "La edad debe ser numérica"
        });
    }

    res.status(200).json({
        success: true,
        mensaje: "Usuario creado correctamente"
    });
});

// Reto 3 y 4 - Login + Token
app.post('/login', (req, res) => {
    const { usuario, password } = req.body;

    if (usuario === "admin" && password === "1234") {
        return res.json({
            success: true,
            mensaje: "Acceso permitido",
            token: process.env.TOKEN_SECRET
        });
    } else {
        return res.status(401).json({
            success: false,
            mensaje: "Acceso denegado"
        });
    }
});

// Reto 5 y 6 - Ruta protegida
app.get('/perfil', validarToken, (req, res) => {
    res.json({
        success: true,
        mensaje: "Bienvenido a tu perfil"
    });
});

// Puerto dinámico
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});
