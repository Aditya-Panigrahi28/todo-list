import { useState, useEffect } from 'react';
import { taskService } from '../services/taskService';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      const response = await taskService.getStatistics();
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  const completionData = [
    { name: 'Completed', value: stats?.completed || 0 },
    { name: 'Pending', value: stats?.pending || 0 }
  ];

  const COLORS = ['#10b981', '#f59e0b'];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Dashboard</h1>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="card">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Tasks</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stats?.total || 0}</p>
            </div>
            <div className="card">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed</h3>
              <p className="text-3xl font-bold text-green-600 mt-2">{stats?.completed || 0}</p>
            </div>
            <div className="card">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</h3>
              <p className="text-3xl font-bold text-yellow-600 mt-2">{stats?.pending || 0}</p>
            </div>
            <div className="card">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Completion Rate</h3>
              <p className="text-3xl font-bold text-primary-600 mt-2">{stats?.completionRate || 0}%</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Task Completion</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={completionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {completionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Priority Distribution</h2>
              <div className="space-y-3">
                {stats?.priorityStats?.map(item => (
                  <div key={item._id} className="flex items-center justify-between">
                    <span className="capitalize font-medium">{item._id}</span>
                    <span className="text-2xl font-bold">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
