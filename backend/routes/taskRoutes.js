const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { taskValidation, validate } = require('../middleware/validation');

router.use(protect);

router.get('/statistics', taskController.getStatistics);
router.post('/', taskValidation, validate, taskController.createTask);
router.get('/', taskController.getTasks);
router.get('/:id', taskController.getTask);
router.put('/:id', taskValidation, validate, taskController.updateTask);
router.delete('/:id', taskController.deleteTask);
router.patch('/:id/toggle', taskController.toggleComplete);
router.post('/reorder', taskController.reorderTasks);

module.exports = router;
