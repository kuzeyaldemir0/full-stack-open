import { useState, useEffect } from 'react'
import BlogList from './components/BlogList'
import blogService from './services/blogs'
import BlogForm from './components/BlogForm'
import LoginForm from './components/loginForm'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs( blogs )
    )
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedUser')
    if (loggedUserJSON) {
      const savedUser = JSON.parse(loggedUserJSON)
      setUser(savedUser)
      blogService.setToken(savedUser.token)
    }
  }, [])

  const handleLogout = () => {
    setUser(null)
    window.localStorage.removeItem('loggedUser')
  }

  const notification = () => {
    if (message !== '') {
      return <h3>{message}</h3>
    }
  }

  return (
    <div>
      {!user && (
        <LoginForm setUser={setUser} setMessage={setMessage} />
      )}
      {user && (
        <div>
          <p>{user.name} logged in</p>
          <button type='button' onClick={handleLogout}>logout</button>
          <BlogForm setBlogs={setBlogs} setMessage={setMessage} />
          <BlogList blogs={blogs} />
          {notification()}
        </div>
      )}
    </div>
  )
}

export default App