import { useState, useEffect } from 'react';
import { FiPlus } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import TaskFilters from '../components/TaskFilters';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import Modal from '../components/Modal';
import { useTasks } from '../hooks/useTasks';

const Tasks = () => {
  const { fetchTasks } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleOpenModal = (task = null) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedTask(null);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Tasks</h1>
            <button onClick={() => handleOpenModal()} className="btn-primary flex items-center space-x-2">
              <FiPlus className="w-5 h-5" />
              <span>New Task</span>
            </button>
          </div>

          <TaskFilters />
          <TaskList onEdit={handleOpenModal} />

          <Modal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            title={selectedTask ? 'Edit Task' : 'Create New Task'}
          >
            <TaskForm task={selectedTask} onClose={handleCloseModal} />
          </Modal>
        </main>
      </div>
    </div>
  );
};

export default Tasks;
