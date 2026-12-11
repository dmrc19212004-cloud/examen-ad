const express = require('express');
const Pais = require('../models/Pais');
const { paisSchema } = require('../schemas/paisSchema');
const { verificarConexionBD } = require('../db');

const router = express.Router();

router.use(async (req, res, next) => {
  try {
    await verificarConexionBD();
    next();
  } catch (error) {
    res.status(503).json({
      error: 'Servicio temporalmente no disponible: sin conexión con la base de datos MySQL',
      detalle: error.message
    });
  }
});

router.get('/pais', async (req, res, next) => {
  try {
    const paises = await Pais.query().orderBy('id', 'asc');
    res.json(paises);
  } catch (err) {
    next(err);
  }
});

router.get('/pais/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(404).json({ error: 'País no encontrado' });
    }
    const pais = await Pais.query().findById(id);
    if (!pais) {
      return res.status(404).json({ error: 'País no encontrado' });
    }
    res.json(pais);
  } catch (err) {
    next(err);
  }
});

router.post('/pais', async (req, res, next) => {
  try {
    const { error, value } = paisSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        error: 'Datos inválidos',
        detalles: error.details.map((d) => d.message)
      });
    }

    const creado = await Pais.query().insertAndFetch(value);
    res.status(201).json(creado);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        error: 'Datos inválidos',
        detalles: ['Ya existe un país registrado con ese nombre']
      });
    }
    next(err);
  }
});

router.put('/pais/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(404).json({ error: 'País no encontrado' });
    }

    const { error, value } = paisSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        error: 'Datos inválidos',
        detalles: error.details.map((d) => d.message)
      });
    }

    const actualizado = await Pais.query().patchAndFetchById(id, value);
    if (!actualizado) {
      return res.status(404).json({ error: 'País no encontrado' });
    }
    res.json(actualizado);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        error: 'Datos inválidos',
        detalles: ['Ya existe un país registrado con ese nombre']
      });
    }
    next(err);
  }
});

router.delete('/pais/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(404).json({ error: 'País no encontrado' });
    }

    const borrados = await Pais.query().deleteById(id);
    if (!borrados) {
      return res.status(404).json({ error: 'País no encontrado' });
    }
    res.json({ mensaje: 'País eliminado correctamente', id });
  } catch (err) {
    next(err);
  }
});

module.exports = router;