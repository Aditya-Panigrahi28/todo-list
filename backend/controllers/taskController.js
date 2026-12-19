const Task = require('../models/Task');
const { AppError } = require('../utils/errorClasses');

exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, user: req.user._id });
    res.status(201).json({ success: true, message: 'Task created successfully', data: { task } });
  } catch (error) {
    next(error);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const { completed, priority, category, search, sortBy = 'createdAt', order = 'desc', page = 1, limit = 10 } = req.query;
    const query = { user: req.user._id };

    if (completed !== undefined) query.completed = completed === 'true';
    if (priority) query.priority = priority;
    if (category) query.category = category;
    if (search) query.$text = { $search: search };

    const sortOrder = order === 'asc' ? 1 : -1;
    const sortOptions = { [sortBy]: sortOrder };
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const tasks = await Task.find(query).sort(sortOptions).limit(parseInt(limit)).skip(skip);
    const total = await Task.countDocuments(query);

    res.status(200).json({
      success: true,
      data: { tasks, pagination: { total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) } }
    });
  } catch (error) {
    next(error);
  }
};

exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return next(new AppError('Task not found', 404));
    res.status(200).json({ success: true, data: { task } });
  } catch (error) {
    next(error);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!task) return next(new AppError('Task not found', 404));
    res.status(200).json({ success: true, message: 'Task updated successfully', data: { task } });
  } catch (error) {
    next(error);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return next(new AppError('Task not found', 404));
    res.status(200).json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
};

exports.toggleComplete = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return next(new AppError('Task not found', 404));
    task.completed = !task.completed;
    await task.save();
    res.status(200).json({ success: true, message: 'Task status updated', data: { task } });
  } catch (error) {
    next(error);
  }
};

exports.reorderTasks = async (req, res, next) => {
  try {
    const { tasks } = req.body;
    const bulkOps = tasks.map((task, index) => ({
      updateOne: { filter: { _id: task.id, user: req.user._id }, update: { order: index } }
    }));
    await Task.bulkWrite(bulkOps);
    res.status(200).json({ success: true, message: 'Tasks reordered successfully' });
  } catch (error) {
    next(error);
  }
};

exports.getStatistics = async (req, res, next) => {
  try {
    const total = await Task.countDocuments({ user: req.user._id });
    const completed = await Task.countDocuments({ user: req.user._id, completed: true });
    const pending = total - completed;
    const completionRate = total > 0 ? ((completed / total) * 100).toFixed(2) : 0;

    const priorityStats = await Task.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$priority', count: { $sum: 1 } } }
    ]);

    const categoryStats = await Task.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    res.status(200).json({
      success: true,
      data: { total, completed, pending, completionRate: parseFloat(completionRate), priorityStats, categoryStats }
    });
  } catch (error) {
    next(error);
  }
};
