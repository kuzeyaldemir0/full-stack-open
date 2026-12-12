import { useState, useEffect } from 'react'
import BlogList from './components/BlogList'
import blogService from './services/blogs'
import BlogForm from './components/BlogForm'
import LoginForm from './components/loginForm'
import Togglable from './components/Togglable'
import Blog from './components/Blog'
import {
  BrowserRouter as Router,
  Routes, Route, Link
} from 'react-router-dom'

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

  const createBlog = async (blog) => {
    const savedBlog = await blogService.create(blog)
    setBlogs(currentBlogs => currentBlogs.concat(savedBlog))
    setMessage('A new blog has been added!')
    setTimeout(() => setMessage(''), 3000)
  }

  const handleLike = async (likedBlog) => {
    try {
      const updatedBlog = await blogService.update({ ...likedBlog, likes: likedBlog.likes + 1 })
      setBlogs(currentBlogs => currentBlogs.map(blog =>
        blog.id === updatedBlog.id ? updatedBlog : blog
      ))
    } catch (error) {
      console.error('Error liking a blog', error)
    }
  }

  const handleRemove = (deletedBlog) => {
    setBlogs(blogs.filter(blog => blog.id !== deletedBlog.id))
  }

  const handleRemoveButton = async () => {
    try {
      const userConfirmed = window.confirm(`Remove ${blog.title}???`)
      if (userConfirmed) {
        await blogService.remove(blog)
        handleRemove(blog)
      }
    } catch (error) {
      console.error('Error removing a blog', error)
    }
  }

  const padding = {
    padding: 5
  }

  return (
    <Router>
      <div>
        <Link style={padding} to={'/'}>blogs</Link>
        {!user && <Link style={padding} to={'/login'}>login</Link>}
        {user && <button onClick={handleLogout}>logout</button>}
      </div>
      <Routes>
        <Route path='/' element={
          <BlogList blogs={blogs.toSorted((a, b) => b.likes - a.likes)} />
        } />
        <Route path='/login' element={
          <LoginForm setUser={setUser} setMessage={setMessage} />
        } />
        <Route path='/blogs/:id' element={
          <Blog blogs={blogs} user={user} handleLike={handleLike} />
        } />
      </Routes>
    </Router>
  )
}

export default App
