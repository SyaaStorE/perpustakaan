import Joi from 'joi';

export const pinjamBukuValidation = Joi.object({
    book_id: Joi.number().integer().positive().required().messages({
        'number.base': 'ID Buku harus berupa angka.',
        'number.integer': 'ID Buku harus berupa bilangan bulat.',
        'number.positive': 'ID Buku tidak valid.',
        'any.required': 'ID Buku wajib diisi untuk melakukan peminjaman.'
    })
});

export const kembaliBukuValidation = Joi.object({
    transaction_id: Joi.number().integer().positive().required().messages({
        'number.base': 'ID Transaksi harus berupa angka.',
        'any.required': 'ID Transaksi wajib disertakan untuk pengembalian.'
    })
});

export const adminPinjamValidation = Joi.object({
    nim: Joi.string().max(20).required().messages({
        'string.empty': 'NIM Mahasiswa wajib diisi oleh Admin.'
    }),
    book_id: Joi.number().integer().positive().required(),
    tgl_kembali: Joi.date().iso().required().messages({
        'any.required': 'Tanggal kembali wajib diisi oleh Admin',
        'date.format': 'Format tanggal harus YYYY-MM-DD'
    })
});

export const approveBookingValidation = Joi.object({
    transaction_id: Joi.number().integer().positive().required().messages({
        'number.base': 'ID Transaksi harus berupa angka.',
        'any.required': 'ID Transaksi wajib disertakan.'
    }),
    tgl_kembali: Joi.date().iso().required().messages({
        'any.required': 'Tanggal kembali wajib diisi oleh Admin.',
        'date.format': 'Format tanggal harus YYYY-MM-DD'
    })
});