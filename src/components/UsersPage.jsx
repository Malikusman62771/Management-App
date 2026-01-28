import React, { useState, useEffect } from 'react'
import './UsersPage.css'

function UsersPage() {
  const [users, setUsers] = useState([])
  const [teams, setTeams] = useState([])
  const [selectedUser, setSelectedUser] = useState(null)
  const [selectedTeam, setSelectedTeam] = useState(null)
  const [viewMode, setViewMode] = useState('users') // 'users' or 'teams'
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [showAddUserModal, setShowAddUserModal] = useState(false)
  const [showAddTeamModal, setShowAddTeamModal] = useState(false)
  const [activeTab, setActiveTab] = useState('all')

  // Sample data - in a real app, this would come from an API
  useEffect(() => {
    const sampleUsers = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@example.com',
        role: 'admin',
        avatar: 'JD',
        team: 'Engineering',
        department: 'Technology',
        location: 'San Francisco, CA',
        status: 'active',
        lastActive: '2 hours ago',
        joinedDate: '2023-01-15',
        phone: '+1 (555) 123-4567',
        projects: 12,
        tasksCompleted: 89,
        rating: 4.8,
        skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'Python'],
        bio: 'Senior full-stack developer with 8+ years of experience in web development.',
        social: {
          github: 'https://github.com/johndoe',
          linkedin: 'https://linkedin.com/in/johndoe'
        }
      },
      {
        id: 2,
        name: 'Sarah Wilson',
        email: 'sarah.wilson@example.com',
        role: 'manager',
        avatar: 'SW',
        team: 'Marketing',
        department: 'Marketing',
        location: 'New York, NY',
        status: 'active',
        lastActive: '5 minutes ago',
        joinedDate: '2023-02-20',
        phone: '+1 (555) 987-6543',
        projects: 8,
        tasksCompleted: 67,
        rating: 4.9,
        skills: ['Marketing Strategy', 'Content Creation', 'SEO', 'Analytics', 'Social Media'],
        bio: 'Marketing manager focused on digital marketing and brand development.',
        social: {
          twitter: 'https://twitter.com/sarahwilson',
          linkedin: 'https://linkedin.com/in/sarahwilson'
        }
      },
      {
        id: 3,
        name: 'Michael Chen',
        email: 'michael.chen@example.com',
        role: 'developer',
        avatar: 'MC',
        team: 'Engineering',
        department: 'Technology',
        location: 'Seattle, WA',
        status: 'active',
        lastActive: '1 day ago',
        joinedDate: '2023-03-10',
        phone: '+1 (555) 456-7890',
        projects: 15,
        tasksCompleted: 124,
        rating: 4.7,
        skills: ['React', 'Vue.js', 'Node.js', 'MongoDB', 'Docker'],
        bio: 'Full-stack developer passionate about creating scalable web applications.',
        social: {
          github: 'https://github.com/michaelchen'
        }
      },
      {
        id: 4,
        name: 'Emily Rodriguez',
        email: 'emily.rodriguez@example.com',
        role: 'designer',
        avatar: 'ER',
        team: 'Design',
        department: 'Creative',
        location: 'Los Angeles, CA',
        status: 'active',
        lastActive: '3 hours ago',
        joinedDate: '2023-04-05',
        phone: '+1 (555) 234-5678',
        projects: 6,
        tasksCompleted: 45,
        rating: 4.6,
        skills: ['UI/UX Design', 'Figma', 'Adobe Creative Suite', 'Prototyping'],
        bio: 'UX/UI designer focused on creating intuitive and beautiful user experiences.',
        social: {
          dribbble: 'https://dribbble.com/emilyrodriguez',
          behance: 'https://www.behance.net/emilyrodriguez'
        }
      },
      {
        id: 5,
        name: 'David Kim',
        email: 'david.kim@example.com',
        role: 'developer',
        avatar: 'DK',
        team: 'Engineering',
        department: 'Technology',
        location: 'San Francisco, CA',
        status: 'inactive',
        lastActive: '2 weeks ago',
        joinedDate: '2023-01-20',
        phone: '+1 (555) 345-6789',
        projects: 10,
        tasksCompleted: 78,
        rating: 4.5,
        skills: ['Python', 'Data Science', 'Machine Learning', 'SQL', 'Tableau', 'Power BI'],
        bio: 'Data scientist with expertise in machine learning and predictive analytics.',
        social: {
          github: 'https://github.com/davidkim'
        }
      },
      {
        id: 6,
        name: 'Lisa Thompson',
        email: 'lisa.thompson@example.com',
        role: 'manager',
        avatar: 'LT',
        team: 'Sales',
        department: 'Sales',
        location: 'Chicago, IL',
        status: 'active',
        lastActive: '30 minutes ago',
        joinedDate: '2023-05-12',
        phone: '+1 (555) 567-8901',
        projects: 9,
        tasksCompleted: 56,
        rating: 4.8,
        skills: ['Sales Strategy', 'CRM', 'Customer Success', 'Negotiation'],
        bio: 'Sales manager with proven track record of exceeding targets.',
        social: {
          linkedin: 'https://linkedin.com/lisathompson'
        }
      },
      {
        id: 7,
        name: 'James Anderson',
        email: 'james.anderson@example.com',
        role: 'analyst',
        avatar: 'JA',
        team: 'Analytics',
        department: 'Data',
        location: 'Boston, MA',
        status: 'active',
        lastActive: '1 hour ago',
        joinedDate: '2023-06-18',
        phone: '+1 (555) 678-9012',
        projects: 11,
        tasksCompleted: 92,
        rating: 4.9,
        skills: ['Python', 'R', 'SQL', 'Tableau', 'Power BI'],
        bio: 'Business analyst focused on data visualization and reporting.',
        social: {
          linkedin: 'https://linkedin.com/jamesanderson'
        }
      },
      {
        id: 8,
        name: 'Patricia Martinez',
        email: 'patricia.martinez@example.com',
        role: 'developer',
        avatar: 'PM',
        team: 'Engineering',
        department: 'Technology',
        location: 'Austin, TX',
        status: 'active',
        lastActive: '4 hours ago',
        joinedDate: '2023-07-22',
        phone: '+1 (555) 789-0123',
        projects: 13,
        tasksCompleted: 101,
        rating: 4.4,
        skills: ['Java', 'Spring Boot', 'AWS', 'Docker', 'Kubernetes'],
        bio: 'Backend developer specializing in enterprise applications and cloud architecture.',
        social: {
          github: 'https://github.com/patriciamartinez'
        }
      }
    ]

    const sampleTeams = [
      {
        id: 1,
        name: 'Engineering',
        description: 'Software development and technical operations',
        lead: 'John Doe',
        members: 4,
        projects: 25,
        status: 'active',
        created: '2023-01-01',
        color: '#667eea',
        skills: ['React', 'Node.js', 'TypeScript', 'Python', 'Docker', 'AWS', 'MongoDB']
      },
      {
        id: 2,
        name: 'Marketing',
        description: 'Marketing campaigns and brand management',
        lead: 'Sarah Wilson',
        members: 3,
        projects: 18,
        status: 'active',
        created: '2023-02-01',
        color: '#10b981',
        skills: ['Content Marketing', 'SEO', 'Google Analytics', 'Social Media', 'Email Marketing']
      },
      {
        id: 3,
        name: 'Design',
        description: 'UI/UX design and creative services',
        lead: 'Emily Rodriguez',
        members: 2,
        projects: 12,
        status: 'active',
        created: '2023-03-01',
        color: '#f59e0b',
        skills: ['Figma', 'Adobe Creative Suite', 'Sketch', 'Adobe XD', 'Prototyping']
      },
      {
        id: 4,
        name: 'Sales',
        description: 'Sales operations and customer relations',
        lead: 'Lisa Thompson',
        members: 3,
        projects: 15,
        status: 'active',
        created: '2023-04-01',
        color: '#ef4444',
        skills: ['Salesforce', 'HubSpot', 'Pipedrive', 'Outreach', 'Customer Success']
      },
      {
        id: 5,
        name: 'Analytics',
        description: 'Data analysis and business intelligence',
        lead: 'James Anderson',
        members: 2,
        projects: 20,
        status: 'active',
        created: '2023-05-01',
        color: '#8b5cf6',
        skills: ['Python', 'R', 'SQL', 'Tableau', 'Power BI', 'Machine Learning']
      }
    ]

    setUsers(sampleUsers)
    setTeams(sampleTeams)
  }, [])

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.team.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === 'all' || user.role === filterRole
    const matchesTab = activeTab === 'all' || user.status === activeTab
    return matchesSearch && matchesRole && matchesTab
  })

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return '#ef4444'
      case 'manager': return '#f59e0b'
      case 'developer': return '#667eea'
      case 'designer': return '#8b5cf6'
      case 'analyst': return '#10b981'
      default: return '#6b7280'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#22c55e'
      case 'inactive': return '#6b7280'
      case 'pending': return '#f59e0b'
      default: return '#6b7280'
    }
  }

  const handleUserClick = (user) => {
    setSelectedUser(user)
  }

  const handleTeamClick = (team) => {
    setSelectedTeam(team)
  }

  const closeUserDetails = () => {
    setSelectedUser(null)
  }

  const closeTeamDetails = () => {
    setSelectedTeam(null)
  }

  const getTeamMembers = (teamId) => {
    return users.filter(user => user.team === teams.find(t => t.id === teamId)?.name)
  }

  return (
    <div className="users-page">
      <div className="users-header">
        <h2>{viewMode === 'users' ? 'User Management' : 'Team Management'}</h2>
        <p>{viewMode === 'users' ? 'Manage users and their permissions' : 'Manage teams and team members'}</p>
      </div>

      {/* View Mode Toggle */}
      <div className="view-toggle">
        <button
          className={`toggle-btn ${viewMode === 'users' ? 'active' : ''}`}
          onClick={() => setViewMode('users')}
        >
          👥 Users
        </button>
        <button
          className={`toggle-btn ${viewMode === 'teams' ? 'active' : ''}`}
          onClick={() => setViewMode('teams')}
        >
          👥 Teams
        </button>
      </div>

      {/* Search and Filters */}
      <div className="users-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder={`Search ${viewMode}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        {viewMode === 'users' && (
          <div className="filter-dropdown">
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Roles</option>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="developer">Developer</option>
              <option value="designer">Designer</option>
              <option value="analyst">Analyst</option>
            </select>
          </div>
        )}

        {viewMode === 'users' && (
          <div className="status-tabs">
            <button
              className={`status-tab ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All
            </button>
            <button
              className={`status-tab ${activeTab === 'active' ? 'active' : ''}`}
              onClick={() => setActiveTab('active')}
            >
              Active
            </button>
            <button
              className={`status-tab ${activeTab === 'inactive' ? 'active' : ''}`}
              onClick={() => setActiveTab('inactive')}
            >
              Inactive
            </button>
          </div>
        )}

        <button className="add-btn primary">
          {viewMode === 'users' ? '+ Add User' : '+ Add Team'}
        </button>
      </div>

      {/* Content Grid */}
      <div className="content-grid">
        {viewMode === 'users' ? (
          <>
            {/* Users Grid */}
            <div className="users-grid">
              {filteredUsers.map(user => (
                <div
                  key={user.id}
                  className="user-card"
                  onClick={() => handleUserClick(user)}
                >
                  <div className="user-avatar">
                    {user.avatar}
                  </div>
                  <div className="user-info">
                    <h3>{user.name}</h3>
                    <p className="user-email">{user.email}</p>
                    <div className="user-meta">
                      <span className="role-badge" style={{ backgroundColor: getRoleColor(user.role) }}>
                        {user.role}
                      </span>
                      <span className="team-badge">{user.team}</span>
                      <span className="status-badge" style={{ backgroundColor: getStatusColor(user.status) }}>
                        {user.status}
                      </span>
                    </div>
                    <div className="user-stats">
                      <span className="stat">
                        <span className="stat-value">{user.projects}</span>
                        <span className="stat-label">Projects</span>
                      </span>
                      <span className="stat">
                        <span className="stat-value">{user.tasksCompleted}</span>
                        <span className="stat-label">Tasks</span>
                      </span>
                      <span className="stat">
                        <span className="stat-value">{user.rating}</span>
                        <span className="stat-label">Rating</span>
                      </span>
                    </div>
                    <div className="user-skills">
                      <div className="skills-list">
                        {user.skills.slice(0, 3).map((skill, index) => (
                          <span key={index} className="skill-tag">
                            {skill}
                          </span>
                        ))}
                        {user.skills.length > 3 && (
                          <span className="skill-tag">+{user.skills.length - 3} more</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* User Details Modal */}
            {selectedUser && (
              <div className="modal-overlay" onClick={closeUserDetails}>
                <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                  <div className="modal-header">
                    <h3>User Details</h3>
                    <button className="close-btn" onClick={closeUserDetails}>×</button>
                  </div>
                  <div className="modal-content">
                    <div className="user-profile">
                      <div className="user-avatar large">
                        {selectedUser.avatar}
                      </div>
                      <div className="profile-info">
                        <h2>{selectedUser.name}</h2>
                        <p className="user-email">{selectedUser.email}</p>
                        <p className="user-role" style={{ color: getRoleColor(selectedUser.role) }}>
                          {selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1)}
                        </p>
                      </div>
                    </div>
                    <div className="user-details">
                      <div className="detail-section">
                        <h4>Contact Information</h4>
                        <div className="detail-grid">
                          <div className="detail-item">
                            <label>Phone:</label>
                            <span>{selectedUser.phone}</span>
                          </div>
                          <div className="detail-item">
                            <label>Location:</label>
                            <span>{selectedUser.location}</span>
                          </div>
                          <div className="detail-item">
                            <label>Department:</label>
                            <span>{selectedUser.department}</span>
                          </div>
                        </div>
                      </div>
                      <div className="detail-section">
                        <h4>Activity</h4>
                        <div className="detail-grid">
                          <div className="detail-item">
                            <label>Team:</label>
                            <span>{selectedUser.team}</span>
                          </div>
                          <div className="detail-item">
                            <label>Status:</label>
                            <span className={`status-badge ${selectedUser.status}`} style={{ backgroundColor: getStatusColor(selectedUser.status) }}>
                              {selectedUser.status}
                            </span>
                          </div>
                          <div className="detail-item">
                            <label>Last Active:</label>
                            <span>{selectedUser.lastActive}</span>
                          </div>
                          <div className="detail-item">
                            <label>Joined:</label>
                            <span>{selectedUser.joinedDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="detail-section">
                        <h4>Performance</h4>
                        <div className="detail-grid">
                          <div className="detail-item">
                            <label>Projects:</label>
                            <span>{selectedUser.projects}</span>
                          </div>
                          <div className="detail-item">
                            <label>Tasks Completed:</label>
                            <span>{selectedUser.tasksCompleted}</span>
                          </div>
                          <div className="detail-item">
                            <label>Rating:</label>
                            <span className="rating">
                              {'★'.repeat(Math.floor(selectedUser.rating))}
                              {selectedUser.rating % 1 !== 0 && '☆'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="detail-section">
                        <h4>Skills</h4>
                        <div className="skills-list">
                          {selectedUser.skills.map((skill, index) => (
                            <span key={index} className="skill-tag">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="detail-section">
                        <h4>Social Links</h4>
                        <div className="social-links">
                          {selectedUser.social.github && (
                            <a href={selectedUser.social.github} target="_blank" className="social-link">
                              GitHub
                            </a>
                          )}
                          {selectedUser.social.linkedin && (
                            <a href={selectedUser.social.linkedin} target="_blank" className="social-link">
                              LinkedIn
                            </a>
                          )}
                          {selectedUser.social.twitter && (
                            <a href={selectedUser.social.twitter} target="_blank" className="social-link">
                              Twitter
                            </a>
                          )}
                          {selectedUser.social.dribbble && (
                            <a href={selectedUser.social.dribbble} target="_blank" className="social-link">
                              Dribbble
                            </a>
                          )}
                          {selectedUser.social.behance && (
                            <a href={selectedUser.social.behance} target="_blank" className="social-link">
                              Behance
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="modal-actions">
                      <button className="btn secondary">Edit User</button>
                      <button className="btn danger">Deactivate User</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Teams Grid */}
            <div className="teams-grid">
              {teams.map(team => (
                <div
                  key={team.id}
                  className="team-card"
                  onClick={() => handleTeamClick(team)}
                >
                  <div className="team-header">
                    <div className="team-icon" style={{ backgroundColor: team.color }}>
                      👥
                    </div>
                    <div className="team-info">
                      <h3>{team.name}</h3>
                      <p className="team-description">{team.description}</p>
                    </div>
                  </div>
                  <div className="team-stats">
                    <div className="stat">
                      <span className="stat-value">{team.members}</span>
                      <span className="stat-label">Members</span>
                    </div>
                    <div className="stat">
                      <span className="stat-value">{team.projects}</span>
                      <span className="stat-label">Projects</span>
                    </div>
                    <div className="stat">
                      <span className="stat-value">{team.status}</span>
                      <span className="stat-label">Status</span>
                    </div>
                  </div>
                  <div className="team-lead">
                    <span className="lead-label">Lead:</span>
                    <span className="lead-name">{team.lead}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Team Details Modal */}
            {selectedTeam && (
              <div className="modal-overlay" onClick={closeTeamDetails}>
                <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                  <div className="modal-header">
                    <h3>Team Details</h3>
                    <button className="close-btn" onClick={closeTeamDetails}>×</button>
                  </div>
                  <div className="modal-content">
                    <div className="team-profile">
                      <div className="team-icon large" style={{ backgroundColor: selectedTeam.color }}>
                        👥
                      </div>
                      <div className="team-info">
                        <h2>{selectedTeam.name}</h2>
                        <p className="team-description">{selectedTeam.description}</p>
                        <p className="team-lead">Lead: {selectedTeam.lead}</p>
                      </div>
                    </div>
                    <div className="team-details">
                      <div className="detail-section">
                        <h4>Team Statistics</h4>
                        <div className="detail-grid">
                          <div className="detail-item">
                            <label>Members:</label>
                            <span>{selectedTeam.members}</span>
                          </div>
                          <div className="detail-item">
                            <label>Projects:</label>
                            <span>{selectedTeam.projects}</span>
                          </div>
                          <div className="detail-item">
                            <label>Status:</label>
                            <span className="status-badge active">{selectedTeam.status}</span>
                          </div>
                          <div className="detail-item">
                            <label>Created:</label>
                            <span>{selectedTeam.created}</span>
                          </div>
                        </div>
                      </div>
                      <div className="detail-section">
                        <h4>Team Members</h4>
                        <div className="team-members-list">
                          {getTeamMembers(selectedTeam.id).map(member => (
                            <div key={member.id} className="team-member">
                              <div className="member-avatar">{member.avatar}</div>
                              <div className="member-info">
                                <span className="member-name">{member.name}</span>
                                <span className="member-role" style={{ color: getRoleColor(member.role) }}>
                                  {member.role}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="detail-section">
                        <h4>Team Skills</h4>
                        <div className="skills-list">
                          {selectedTeam.skills.map((skill, index) => (
                            <span key={index} className="skill-tag">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="modal-actions">
                      <button className="btn secondary">Edit Team</button>
                      <button className="btn danger">Archive Team</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default UsersPage
