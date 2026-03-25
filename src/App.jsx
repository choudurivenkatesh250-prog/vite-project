import {BrowserRouter, Routes, Route} from 'react-router-dom'
import UserList from './components/UserLists.jsx'
import UserDetail from './components/UserDetails.jsx'
import Navbar from './components/Navbar.jsx'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/user/:id" element={<UserDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App