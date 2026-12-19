const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');
const multer = require('multer');
const requireAdmin = require('../middleware/requireAdmin');
const path = require('path');
const fs = require('fs');

const { storage } = require('../config/cloudinary');

const allowedVideoTypes = new Set(['video/mp4', 'video/webm', 'video/quicktime', 'video/mpeg']);
const upload = multer({
    storage,
    limits: { fileSize: 200 * 1024 * 1024, files: 1 },
    fileFilter: (req, file, cb) => {
        if (allowedVideoTypes.has(file.mimetype)) return cb(null, true);
        return cb(new Error('Only MP4, WebM, MOV, or MPEG video uploads are allowed'));
    }
});

router.post('/upload', upload.single('video'), videoController.submitVideo);
router.get('/', requireAdmin, videoController.getVideos);

module.exports = router;
