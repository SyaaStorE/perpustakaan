import bcrypt from 'bcryptjs'; 
import jwt from 'jsonwebtoken';
import userRepository from '../repositories/userRepository.js';

const login = async (username, plainPassword) => {
    const user = await userRepository.getUserByUsername(username);
    if (!user) {
        throw new Error('Username atau Password salah');
    }

    const isPasswordValid = await bcrypt.compare(plainPassword, user.password);
    if (!isPasswordValid) {
        throw new Error('Username atau Password salah');
    }

    const payload = {
        id: user.id,
        username: user.username,
        role: user.role
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '24h' });

    return {
        user: { nama: user.nama, username: user.username, role: user.role },
        token: token
    };
};

export default {
    login
};