import { useTasks } from '../hooks/useTasks';
import TaskCard from './TaskCard';
import Loader from './Loader';

const TaskList = ({ onEdit }) => {
  const { tasks, loading, pagination, filters, updateFilters, fetchTasks } = useTasks();

  const handlePageChange = (newPage) => {
    updateFilters({ page: newPage });
    fetchTasks({ page: newPage });
  };

  if (loading) {
    return <Loader />;
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 text-lg">No tasks found. Create your first task!</p>
      </div>
    );
  }

  return (
    <div>
      <div className="space-y-4">
        {tasks.map(task => (
          <TaskCard key={task._id} task={task} onEdit={onEdit} />
        ))}
      </div>

      {pagination.pages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-6">
          <button
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={pagination.page === 1}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Page {pagination.page} of {pagination.pages}
          </span>
          <button
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={pagination.page === pagination.pages}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskList;
