import * as anggotaRepository from '../repositories/anggotaRepository.js';
import bcrypt from 'bcryptjs';

const getAllAnggota = async () => {
    const anggotaList = await anggotaRepository.findAll();
    return anggotaList;
};

const getAnggotaById = async (id) => {
    const anggota = await anggotaRepository.findById(id);
    if (!anggota) {
        throw new Error('Anggota tidak ditemukan');
    }
    return anggota;
};

export const createAnggota = async (data) => {
    const connection = await pool.getConnection();
    
    try {
        await connection.beginTransaction();

        const hashedPassword = await bcrypt.hash(data.password, 10);

       const newUserId = await anggotaRepository.createUserAccount(connection, data.nim, hashedPassword, 'mahasiswa');

        await anggotaRepository.createAnggotaProfile(
            connection, 
            newUserId, 
            data.nama_lengkap, 
            data.nim, 
            data.jurusan, 
            data.no_telp
        );

        await connection.commit(); 
        return { user_id: newUserId, nim: data.nim, nama_lengkap: data.nama_lengkap };

    } catch (error) {
        await connection.rollback(); 
        throw error;
    } finally {
        connection.release();
    }
};

const updateAnggota = async (id, data) => {
    const anggota = await anggotaRepository.findById(id);
    if (!anggota) {
        throw new Error('Anggota tidak ditemukan');
    } 
    await anggotaRepository.update(id, data);
};

const deleteAnggota = async (id) => {
    const anggota = await anggotaRepository.findById(id);
    if (!anggota) {
        throw new Error('Anggota tidak ditemukan');
    }
    await anggotaRepository.removeByUserId(anggota.user_id);
};

const searchAnggota = async (keyword) => {
        if(!keyword) return [];
        return await anggotaRepository.searchAnggota(keyword);
};

export default {
    getAllAnggota,
    getAnggotaById,
    createAnggota,
    updateAnggota,
    deleteAnggota,
    searchAnggota
};