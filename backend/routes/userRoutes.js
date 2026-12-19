const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { updateProfileValidation, changePasswordValidation, validate } = require('../middleware/validation');

router.use(protect);

router.get('/profile', userController.getProfile);
router.put('/profile', updateProfileValidation, validate, userController.updateProfile);
router.put('/change-password', changePasswordValidation, validate, userController.changePassword);
router.post('/profile-picture', upload.single('profilePicture'), userController.uploadProfilePicture);
router.delete('/account', userController.deleteAccount);

module.exports = router;
