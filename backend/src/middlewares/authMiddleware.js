import jwt from 'jsonwebtoken';

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ message: 'Akses ditolak. Token tidak ada.' });

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(403).json({ message: 'Token tidak valid' });
        req.user = decoded; 
        next();
    });
};

 const verifyAdmin = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ message: 'User tidak terautentikasi.' });
    }

    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Akses Ditolak. Fitur ini hanya untuk Admin.' });
    }

    next();
};

export  {
    verifyToken,
    verifyAdmin
};