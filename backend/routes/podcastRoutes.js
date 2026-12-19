const express = require('express');
const router = express.Router();
const podcastController = require('../controllers/podcastController');
const multer = require('multer');
const requireAdmin = require('../middleware/requireAdmin');
const path = require('path');
const { storage } = require('../config/cloudinary');

// Use local disk storage for podcasts if we want to support video uploads easily without Cloudinary size limits, 
// or stick to Cloudinary for thumbnail and disk for video. 
// Given the existing videoRoutes use disk storage, let's use disk storage for podcast videos too.

const diskStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

router.get('/', podcastController.getPodcasts);
const upload = multer({
    storage,
    limits: { fileSize: 200 * 1024 * 1024, files: 2 },
    fileFilter: (req, file, cb) => {
        const isThumbnail = file.fieldname === 'thumbnail';
        const allowedImages = new Set(['image/jpeg', 'image/png', 'image/webp']);
        const allowedVideos = new Set(['video/mp4', 'video/webm', 'video/quicktime', 'video/mpeg']);
        if ((isThumbnail && allowedImages.has(file.mimetype)) ||
            (file.fieldname === 'video' && allowedVideos.has(file.mimetype))) {
            return cb(null, true);
        }
        return cb(new Error('Unsupported podcast upload type'));
    }
});

router.post('/', requireAdmin, upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'video', maxCount: 1 }]), podcastController.createPodcast);
router.delete('/:id', requireAdmin, podcastController.deletePodcast);

module.exports = router;
