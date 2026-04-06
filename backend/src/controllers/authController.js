import authService from '../services/authService.js';

const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ status: false, message: 'Username dan Password wajib diisi' });
        }

        const authData = await authService.login(username, password);

        res.status(200).json({
            status: true,
            message: 'Login berhasil',
            data: authData
        });

    } catch (error) {
        res.status(401).json({ status: false, message: error.message });
    }
};

export default {
    loginUser
};