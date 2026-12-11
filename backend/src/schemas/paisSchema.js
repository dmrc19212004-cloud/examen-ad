const Joi = require('joi');

const paisSchema = Joi.object({
  nombre: Joi.string().trim().min(2).max(120).required().messages({
    'string.empty': 'El nombre del país es obligatorio',
    'string.min': 'El nombre debe tener al menos 2 caracteres',
    'any.required': 'El nombre del país es obligatorio'
  }),
  codigo_iso: Joi.string().trim().length(3).uppercase().required().messages({
    'string.length': 'El código ISO debe tener exactamente 3 letras (ej. ECU)',
    'any.required': 'El código ISO es obligatorio'
  }),
  capital: Joi.string().trim().min(2).max(120).required().messages({
    'string.empty': 'La capital es obligatoria',
    'any.required': 'La capital es obligatoria'
  }),
  region: Joi.string().trim().min(2).max(80).required().messages({
    'string.empty': 'La región es obligatoria',
    'any.required': 'La región es obligatoria'
  }),
  moneda: Joi.string().trim().min(2).max(50).required().messages({
    'string.empty': 'La moneda es obligatoria',
    'any.required': 'La moneda es obligatoria'
  }),
  activo_viajes: Joi.boolean().default(true)
});

module.exports = { paisSchema };