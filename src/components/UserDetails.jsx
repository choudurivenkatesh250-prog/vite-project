import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './styles/userDetails.css'

const UserDetail = () => {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data))
  }, [id])

  if (!user) return <div className="loading">Loading user details...</div>

  return (
    <div className="user-detail-container">
      <button className="back-button" onClick={() => navigate('/')}>
        &#8592; Back to Directory
      </button>

      <div className="detail-card">
        <h2 className="user-name">{user.name}</h2>
        
        <div className="info-grid">
          <div className="info-section">
            <h3>Contact Info</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Website:</strong> {user.website}</p>
          </div>

          <div className="info-section">
            <h3>Address</h3>
            <p>{user.address.street}</p>
            <p>{user.address.suite}</p>
            <p>{user.address.city}, {user.address.zipcode}</p>
          </div>

          <div className="info-section company-section">
            <h3>Company</h3>
            <p className="company-name">{user.company.name}</p>
            <p className="catch-phrase">"{user.company.catchPhrase}"</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserDetail