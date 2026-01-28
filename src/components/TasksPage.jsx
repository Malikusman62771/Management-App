import React, { useState } from 'react'
import './TasksPage.css'

function TasksPage({ projects, onDeleteProject, onUpdateProjectStatus }) {
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ef4444'
      case 'medium':
        return '#f59e0b'
      case 'low':
        return '#10b981'
      default:
        return '#6b7280'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return '#3b82f6'
      case 'completed':
        return '#10b981'
      case 'on-hold':
        return '#f59e0b'
      default:
        return '#6b7280'
    }
  }

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'all' || project.status === filter
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  const isOverdue = (deadline) => {
    return new Date(deadline) < new Date()
  }

  return (
    <div className="tasks-page">
      <div className="tasks-header">
        <div className="header-left">
          <h2>Projects & Tasks</h2>
          <p>Manage and track all your projects</p>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-number">{projects.length}</span>
            <span className="stat-label">Total Projects</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{projects.filter(p => p.status === 'active').length}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{projects.filter(p => p.status === 'completed').length}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>
      </div>

      <div className="tasks-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
          <button
            className={`filter-btn ${filter === 'on-hold' ? 'active' : ''}`}
            onClick={() => setFilter('on-hold')}
          >
            On Hold
          </button>
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📁</div>
            <h3>No projects found</h3>
            <p>
              {searchTerm || filter !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Click "+ New Project" to create your first project'
              }
            </p>
          </div>
        ) : (
          filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <div className="project-actions">
                  <select
                    value={project.status}
                    onChange={(e) => onUpdateProjectStatus(project.id, e.target.value)}
                    className="status-select"
                  >
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="on-hold">On Hold</option>
                  </select>
                  <button
                    onClick={() => onDeleteProject(project.id)}
                    className="delete-btn"
                    title="Delete project"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-meta">
                <div className="meta-item">
                  <span className="meta-label">Priority:</span>
                  <span 
                    className="priority-badge"
                    style={{ backgroundColor: getPriorityColor(project.priority) }}
                  >
                    {project.priority.charAt(0).toUpperCase() + project.priority.slice(1)}
                  </span>
                </div>

                <div className="meta-item">
                  <span className="meta-label">Deadline:</span>
                  <span className={`deadline ${isOverdue(project.deadline) ? 'overdue' : ''}`}>
                    {formatDate(project.deadline)}
                  </span>
                </div>

                {project.assignedTo && (
                  <div className="meta-item">
                    <span className="meta-label">Assigned to:</span>
                    <span className="assignee">{project.assignedTo}</span>
                  </div>
                )}

                <div className="meta-item">
                  <span className="meta-label">Status:</span>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(project.status) }}
                  >
                    {project.status.charAt(0).toUpperCase() + project.status.slice(1).replace('-', ' ')}
                  </span>
                </div>
              </div>

              <div className="project-footer">
                <span className="created-date">
                  Created {formatDate(project.createdAt)}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default TasksPage
