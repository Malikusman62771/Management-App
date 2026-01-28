import React from 'react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import './AnalyticsPage.css'

const AnalyticsPage = () => {
  // Sample data for charts
  const revenueData = [
    { month: 'Jan', revenue: 4000, users: 2400 },
    { month: 'Feb', revenue: 3000, users: 1398 },
    { month: 'Mar', revenue: 2000, users: 9800 },
    { month: 'Apr', revenue: 2780, users: 3908 },
    { month: 'May', revenue: 1890, users: 4800 },
    { month: 'Jun', revenue: 2390, users: 3800 },
    { month: 'Jul', revenue: 3490, users: 4300 },
    { month: 'Aug', revenue: 4200, users: 5100 },
    { month: 'Sep', revenue: 3800, users: 4700 },
    { month: 'Oct', revenue: 4500, users: 5200 },
    { month: 'Nov', revenue: 5200, users: 5800 },
    { month: 'Dec', revenue: 6100, users: 6500 }
  ]

  const projectStatusData = [
    { name: 'Completed', value: 45, color: '#10b981' },
    { name: 'In Progress', value: 30, color: '#667eea' },
    { name: 'On Hold', value: 15, color: '#f59e0b' },
    { name: 'Not Started', value: 10, color: '#ef4444' }
  ]

  const teamPerformanceData = [
    { name: 'Team A', completed: 85, pending: 15 },
    { name: 'Team B', completed: 72, pending: 28 },
    { name: 'Team C', completed: 90, pending: 10 },
    { name: 'Team D', completed: 65, pending: 35 },
    { name: 'Team E', completed: 78, pending: 22 }
  ]

  const userActivityData = [
    { day: 'Mon', activeUsers: 1200, newUsers: 45 },
    { day: 'Tue', activeUsers: 1350, newUsers: 52 },
    { day: 'Wed', activeUsers: 1180, newUsers: 38 },
    { day: 'Thu', activeUsers: 1420, newUsers: 61 },
    { day: 'Fri', activeUsers: 1580, newUsers: 73 },
    { day: 'Sat', activeUsers: 980, newUsers: 28 },
    { day: 'Sun', activeUsers: 890, newUsers: 22 }
  ]

  const priorityDistribution = [
    { priority: 'High', count: 25 },
    { priority: 'Medium', count: 45 },
    { priority: 'Low', count: 30 }
  ]

  const COLORS = ['#667eea', '#764ba2', '#f59e0b', '#10b981']

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{`${label}`}</p>
          {payload.map((entry, index) => (
            <p key={index} className="tooltip-value" style={{ color: entry.color }}>
              {`${entry.name}: ${entry.value}`}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <h2>Analytics Dashboard</h2>
        <p>Track your performance and gain insights</p>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon">💰</div>
          <div className="metric-content">
            <h3>$45.2k</h3>
            <p>Total Revenue</p>
            <span className="metric-change positive">+12.5%</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">👥</div>
          <div className="metric-content">
            <h3>6,500</h3>
            <p>Total Users</p>
            <span className="metric-change positive">+8.2%</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">📁</div>
          <div className="metric-content">
            <h3>156</h3>
            <p>Active Projects</p>
            <span className="metric-change negative">-3.1%</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">✅</div>
          <div className="metric-content">
            <h3>89%</h3>
            <p>Completion Rate</p>
            <span className="metric-change positive">+5.7%</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        {/* Revenue & Users Trend */}
        <div className="chart-card large">
          <h3>Revenue & User Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area
                type="monotone"
                dataKey="revenue"
                stackId="1"
                stroke="#667eea"
                fill="#667eea"
                fillOpacity={0.6}
                name="Revenue ($)"
              />
              <Area
                type="monotone"
                dataKey="users"
                stackId="2"
                stroke="#764ba2"
                fill="#764ba2"
                fillOpacity={0.6}
                name="Users"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Project Status Distribution */}
        <div className="chart-card">
          <h3>Project Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={projectStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {projectStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Team Performance */}
        <div className="chart-card">
          <h3>Team Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={teamPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="completed" fill="#10b981" name="Completed" />
              <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* User Activity */}
        <div className="chart-card">
          <h3>Weekly User Activity</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userActivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line
                type="monotone"
                dataKey="activeUsers"
                stroke="#667eea"
                strokeWidth={2}
                dot={{ fill: '#667eea' }}
                name="Active Users"
              />
              <Line
                type="monotone"
                dataKey="newUsers"
                stroke="#22c55e"
                strokeWidth={2}
                dot={{ fill: '#22c55e' }}
                name="New Users"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Distribution */}
        <div className="chart-card">
          <h3>Task Priority Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={priorityDistribution} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" stroke="#64748b" />
              <YAxis dataKey="priority" type="category" stroke="#64748b" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" fill="#764ba2" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsPage
