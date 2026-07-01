const express = require('express');
const router = express.Router();

let peliculas = [
    {
        id: 1,
        titulo: 'Interstellar',
        anio: 2014,
        genero: 'Ciencia ficción',
        estrellas: 5,
        descripcion: 'Un grupo de astronautas viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.',
        imagen: 'IMG_1.png',
        etiquetas: ['espacio', 'drama']
    },
    {
        id: 2,
        titulo: 'Coco',
        anio: 2017,
        genero: 'Animación',
        estrellas: 5,
        descripcion: 'Un niño mexicano viaja a la Tierra de los Muertos para descubrir la verdad sobre su familia y la música.',
        imagen: 'IMG_2.png',
        etiquetas: ['familiar', 'musical']
    },
    {
        id: 3,
        titulo: 'Mad Max: Fury Road',
        anio: 2015,
        genero: 'Acción',
        estrellas: 4,
        descripcion: 'En un desierto post-apocalíptico, Furiosa y Max luchan por escapar de un tirano y sus seguidores.',
        imagen: 'IMG_3.png',
        etiquetas: ['accion', 'distopia']
    },
    {
        id: 4,
        titulo: 'Your Name',
        anio: 2016,
        genero: 'Anime',
        estrellas: 5,
        descripcion: 'Dos adolescentes descubren que están intercambiando cuerpos misteriosamente y deben encontrarse.',
        imagen: 'IMG_4.png',
        etiquetas: ['romance', 'fantasia']
    },
    {
        id: 5,
        titulo: 'Dragon Ball: La batalla de los Dioses',
        anio: 2013,
        genero: 'Anime',
        estrellas: 5,
        descripcion: 'Es una pelicula recomendada para los que crecieron viendo Dragon Ball',
        imagen: 'IMG_5.png',
        etiquetas: ['Accion', 'fantasia']
    },
    {
        id: 6,
        titulo: 'Dragon Ball: La resurreccion de Frezzer',
        anio: 2015,
        genero: 'Anime',
        estrellas: 5,
        descripcion: 'Es una pelicula donde Goku se reencuentra con Freezer despues de la pelea en el planeta Namek.',
        imagen: 'IMG_6.png',
        etiquetas: ['Accion', 'fantasia']
    },
];

// GET /peliculas
router.get('/', (req, res) => {
    res.json(peliculas);
});

// GET /peliculas/:id
router.get('/:id', (req, res) => {
    const pelicula = peliculas.find(p => p.id === parseInt(req.params.id));
    if (!pelicula) return res.status(404).json({ error: 'Película no encontrada' });
    res.json(pelicula);
});

// POST /peliculas
router.post('/', (req, res) => {
    const { titulo, anio, genero, estrellas, descripcion, imagen, etiquetas, duracion,} = req.body;
    const nuevoId = peliculas.length > 0
        ? peliculas[peliculas.length - 1].id + 1
        : 1;
    const nuevaPelicula = {
        id: nuevoId,
        titulo,
        anio,
        genero,
        estrellas: estrellas || 0,
        descripcion: descripcion || '',
        imagen: imagen || '',
        duracion: duracion || [],
        etiquetas: etiquetas || [],
    };
    peliculas.push(nuevaPelicula);
    res.status(201).json(nuevaPelicula);
});

// PUT /peliculas/:id
router.put('/:id', (req, res) => {
    const pelicula = peliculas.find(p => p.id === parseInt(req.params.id));
    if (!pelicula) return res.status(404).json({ error: 'Película no encontrada' });
    const { titulo, anio, genero, estrellas, descripcion, imagen, etiquetas, duracion } = req.body;
    if (titulo !== undefined) pelicula.titulo = titulo;
    if (anio !== undefined) pelicula.anio = anio;
    if (genero !== undefined) pelicula.genero = genero;
    if (estrellas !== undefined) pelicula.estrellas = estrellas;
    if (descripcion !== undefined) pelicula.descripcion = descripcion;
    if (imagen !== undefined) pelicula.imagen = imagen;
    if (etiquetas !== undefined) pelicula.etiquetas = etiquetas;
    if (duracion !== undefined) pelicula.duracion = duracion;
    res.json(pelicula);
});

// DELETE /peliculas/:id
router.delete('/:id', (req, res) => {
    const index = peliculas.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Película no encontrada' });
    const eliminada = peliculas.splice(index, 1)[0];
    res.json({ mensaje: 'Película eliminada', pelicula: eliminada });
});

module.exports = router;