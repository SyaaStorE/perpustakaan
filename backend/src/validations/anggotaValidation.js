import Joi from 'joi';

export const updateAnggotaValidation = Joi.object({
    nama_lengkap: Joi.string().max(150).required(),
    nim: Joi.string().max(20).required(),
    jurusan: Joi.string().max(100).optional().allow(null, ''),
    no_telp: Joi.string().max(20).optional().allow(null, '')
});


export const createAnggotaValidation = Joi.object({
    nama_lengkap: Joi.string().max(150).required(),
    nim: Joi.string().max(20).required(),
    jurusan: Joi.string().max(100).optional().allow(null, ''),
    no_telp: Joi.string().max(20).optional().allow(null, '')
});