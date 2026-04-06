import anggotaService from '../services/anggotaService.js';
import { updateAnggotaValidation,createAnggotaValidation } from '../validations/anggotaValidation.js';

export const getAllAnggota = async (req, res, next) => {
    try {
        const anggota = await anggotaService.getAllAnggota();
        res.status(200).json({ status: true, data: anggota });
    } catch (err) { next(err); }
};

export const getAnggotaById = async (req, res, next) => {
    try {
        const anggota = await anggotaService.getAnggotaById(req.params.id);
        res.status(200).json({ status: true, data: anggota });
    } catch (err) { next(err); 

    }
};

export const createAnggota = async (req, res, next) => {
    try {
        const data = req.body;

        if (!data.nim || !data.password || !data.nama_lengkap) {
            return res.status(400).json({ 
                status: false,
                message: "Gagal: NIM, Password, dan Nama Lengkap wajib diisi dengan benar!" 
            });
        }

        const result = await anggotaService.createAnggota(data);

        res.status(201).json({ 
            status: true,
            message: 'Akun mahasiswa dan profil anggota berhasil dibuat', 
            data: result 
        });
    } catch (err) {
        next(err);
    }
};

export const updateAnggota = async (req, res, next) => {
    try {
        const { error, value } = updateAnggotaValidation.validate(req.body, { abortEarly: false });
        if (error) return res.status(400).json({ status: false, errors: error.details.map(e => e.message) });

        await anggotaService.updateAnggota(req.params.id, value);
        res.status(200).json({ status: true, message: 'Data anggota berhasil diupdate' });
    } catch (err) {
         next(err); 
        }
};

export const deleteAnggota = async (req, res, next) => {
    try {
        await anggotaService.deleteAnggota(req.params.id);
        res.status(200).json({ status: true, message: 'Anggota dan akun berhasil dihapus' });
    } catch (err) { next(err); }
};

export const searchAnggota = async (req, res, next) => {
    try {
        const keyword = req.query.q;
        const anggota = await anggotaService.searchAnggota(keyword);
        res.status(200).json({ status: true, data: anggota });
    } catch (err) { next(err); }
};