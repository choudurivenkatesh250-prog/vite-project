import { Link } from 'react-router-dom'
import './styles/navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        User Dashboard
      </Link>
    </nav>
  )
}

export default Navbar