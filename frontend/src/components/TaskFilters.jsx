import { useTasks } from '../hooks/useTasks';
import { SORT_OPTIONS } from '../utils/constants';
import { debounce } from '../utils/helpers';
import { useCallback } from 'react';

const TaskFilters = () => {
  const { filters, updateFilters, fetchTasks } = useTasks();

  const debouncedSearch = useCallback(
    debounce((value) => {
      updateFilters({ search: value, page: 1 });
      fetchTasks({ search: value, page: 1 });
    }, 500),
    []
  );

  const handleSearchChange = (e) => {
    debouncedSearch(e.target.value);
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { [key]: value, page: 1 };
    updateFilters(newFilters);
    fetchTasks(newFilters);
  };

  return (
    <div className="card mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          type="text"
          placeholder="Search tasks..."
          onChange={handleSearchChange}
          className="input-field"
        />

        <select
          value={filters.completed === undefined ? 'all' : filters.completed ? 'true' : 'false'}
          onChange={(e) => handleFilterChange('completed', e.target.value === 'all' ? undefined : e.target.value === 'true')}
          className="input-field"
        >
          <option value="all">All Tasks</option>
          <option value="false">Pending</option>
          <option value="true">Completed</option>
        </select>

        <select
          value={filters.priority}
          onChange={(e) => handleFilterChange('priority', e.target.value)}
          className="input-field"
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <select
          value={filters.sortBy}
          onChange={(e) => handleFilterChange('sortBy', e.target.value)}
          className="input-field"
        >
          {SORT_OPTIONS.map(option => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default TaskFilters;
