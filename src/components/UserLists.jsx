import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './styles/U]userLists.css'

const UserList = () => {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [sortField, setSortField] = useState('')
  const [order, setOrder] = useState('asc')

  const navigate = useNavigate()

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  const filteredUsers = users
    .filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (!sortField) return 0
      const valueA = sortField === 'company' ? a.company.name : a[sortField]
      const valueB = sortField === 'company' ? b.company.name : b[sortField]

      if (order === 'asc') {
        return valueA.localeCompare(valueB)
      } else {
        return valueB.localeCompare(valueA)
      }
    })

  const handleSort = field => {
    if (sortField === field) {
      setOrder(prev => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setOrder('asc')
    }
  }

  const getSortIcon = (field) => {
    if (sortField !== field) return '↕️'
    return order === 'asc' ? '↑' : '↓'
  }

  return (
    <div className="list-container">
      <div className="list-header">
        <h2>User Directory</h2>
        <input
          type="text"
          className="search-input"
          placeholder="Search by name or email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="table-responsive">
        <table className="user-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')} className="sortable">
                Name <span>{getSortIcon('name')}</span>
              </th>
              <th>Email</th>
              <th>Phone</th>
              <th onClick={() => handleSort('company')} className="sortable">
                Company <span>{getSortIcon('company')}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map(user => (
                <tr
                  key={user.id}
                  onClick={() => navigate(`/user/${user.id}`)}
                  className="clickable-row"
                >
                  <td data-label="Name">{user.name}</td>
                  <td data-label="Email"><a href={`mailto:${user.email}`} onClick={e => e.stopPropagation()}>{user.email}</a></td>
                  <td data-label="Phone">{user.phone}</td>
                  <td data-label="Company">{user.company.name}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="no-results">No users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default UserList
