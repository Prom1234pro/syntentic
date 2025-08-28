import React from 'react';
import "./dashboard.css";

const stats = [
  { title: 'Active Bots', value: 12 },
  { title: 'Documents', value: 342 },
  { title: 'Conversations Today', value: 98 },
  { title: 'Avg. Response Time', value: '1.2s' },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-white p-4 rounded-lg shadow-sm">
            <p className="text-sm text-gray-500">{stat.title}</p>
            <h2 className="text-2xl font-bold">{stat.value}</h2>
          </div>
        ))}
      </div>

      {/* Recent Conversations Table */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h3 className="text-lg font-semibold mb-4">Recent Conversations</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="p-2 border-b">User</th>
              <th className="p-2 border-b">Bot</th>
              <th className="p-2 border-b">Message</th>
              <th className="p-2 border-b">Time</th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-gray-50">
              <td className="p-2 border-b">John Doe</td>
              <td className="p-2 border-b">SalesBot</td>
              <td className="p-2 border-b">How can I get a quote?</td>
              <td className="p-2 border-b">2 mins ago</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="p-2 border-b">Jane Smith</td>
              <td className="p-2 border-b">SupportBot</td>
              <td className="p-2 border-b">I need help with my order</td>
              <td className="p-2 border-b">5 mins ago</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
