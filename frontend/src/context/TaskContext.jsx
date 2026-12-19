import { createContext, useState, useCallback } from 'react';
import { taskService } from '../services/taskService';
import { toast } from 'react-toastify';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [filters, setFilters] = useState({
    completed: undefined,
    priority: '',
    category: '',
    search: '',
    sortBy: 'createdAt',
    order: 'desc',
    page: 1,
    limit: 10
  });

  const fetchTasks = useCallback(async (customFilters = {}) => {
    setLoading(true);
    try {
      const params = { ...filters, ...customFilters };
      const response = await taskService.getTasks(params);
      setTasks(response.data.tasks);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const createTask = async (taskData) => {
    try {
      const response = await taskService.createTask(taskData);
      setTasks(prev => [response.data.task, ...prev]);
      toast.success('Task created successfully');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create task');
      return { success: false };
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const response = await taskService.updateTask(id, taskData);
      setTasks(prev => prev.map(task => task._id === id ? response.data.task : task));
      toast.success('Task updated successfully');
      return { success: true };
    } catch (error) {
      toast.error('Failed to update task');
      return { success: false };
    }
  };

  const deleteTask = async (id) => {
    try {
      await taskService.deleteTask(id);
      setTasks(prev => prev.filter(task => task._id !== id));
      toast.success('Task deleted successfully');
    } catch (error) {
      toast.error('Failed to delete task');
    }
  };

  const toggleComplete = async (id) => {
    try {
      const response = await taskService.toggleComplete(id);
      setTasks(prev => prev.map(task => task._id === id ? response.data.task : task));
    } catch (error) {
      toast.error('Failed to update task status');
    }
  };

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      loading,
      pagination,
      filters,
      fetchTasks,
      createTask,
      updateTask,
      deleteTask,
      toggleComplete,
      updateFilters
    }}>
      {children}
    </TaskContext.Provider>
  );
};
