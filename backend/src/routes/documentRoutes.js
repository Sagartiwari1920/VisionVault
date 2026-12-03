const express = require('express');
const multer = require('multer');

const {uploadDocument} = require('../controllers/documentController');

const documentRouter = express.Router();

const upload = multer({
    storage: multer.memoryStorage(),
    fileFilter: (req, file, callback) => {
        const allowedTypes = [
            'application/pdf',
            'image/png',
            'image/jpeg'
        ];

        if (!allowedTypes.includes(file.mimetype)) {
            return callback(new Error('Only PDF, PNG, and JPEG files are allowed'));
        }

        callback(null, true);
    }
});

documentRouter.post(
    '/upload',
    upload.single('file'),
    uploadDocument
);

module.exports = { documentRouter };