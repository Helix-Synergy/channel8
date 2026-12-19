const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const requireAdmin = require('../middleware/requireAdmin');

router.post('/', contactController.submitContactForm);
router.get('/', requireAdmin, contactController.getContacts);

module.exports = router;
