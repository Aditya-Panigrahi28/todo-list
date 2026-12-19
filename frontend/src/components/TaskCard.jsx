import { FiEdit2, FiTrash2, FiCalendar } from 'react-icons/fi';
import { useTasks } from '../hooks/useTasks';
import { PRIORITY_COLORS } from '../utils/constants';
import { formatDate, isOverdue } from '../utils/helpers';

const TaskCard = ({ task, onEdit }) => {
  const { toggleComplete, deleteTask } = useTasks();

  const handleToggle = () => {
    toggleComplete(task._id);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task._id);
    }
  };

  return (
    <div className={`card ${task.completed ? 'opacity-60' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggle}
            className="mt-1 w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
          />
          <div className="flex-1">
            <h3 className={`text-lg font-semibold ${task.completed ? 'line-through' : ''}`}>
              {task.title}
            </h3>
            {task.description && (
              <p className="text-gray-600 dark:text-gray-400 mt-1">{task.description}</p>
            )}
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className={`px-2 py-1 rounded text-xs font-medium ${PRIORITY_COLORS[task.priority]}`}>
                {task.priority}
              </span>
              {task.category && (
                <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {task.category}
                </span>
              )}
              {task.dueDate && (
                <span className={`flex items-center space-x-1 text-xs ${isOverdue(task.dueDate) && !task.completed ? 'text-red-600' : 'text-gray-600 dark:text-gray-400'}`}>
                  <FiCalendar />
                  <span>{formatDate(task.dueDate)}</span>
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900 rounded-lg transition-colors"
          >
            <FiEdit2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg transition-colors"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
