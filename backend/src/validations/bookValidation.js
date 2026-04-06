import Joi from 'joi';
export const bookValidation = Joi.object({
    kode_buku: Joi.string().max(20).required(),
    judul: Joi.string().max(200).required(),
    image_url: Joi.string().uri().optional().allow(null, '').messages({
        'string.uri': 'Format URL gambar tidak valid'
    }),
    stok: Joi.number().integer().min(0).required().messages({
        'number.min': 'Stok buku tidak boleh minus'
    })
});