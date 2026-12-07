import { useState, useEffect } from 'react'
import BlogList from './components/BlogList'
import blogService from './services/blogs'
import BlogForm from './components/BlogForm'
import LoginForm from './components/loginForm'
import Togglable from './components/Togglable'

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

  return (
    <div>
      {!user && (
        <Togglable buttonLabel='log in' >
          <LoginForm setUser={setUser} setMessage={setMessage} />
        </Togglable>
      )}
      {user && (
        <div>
          <h2>Blogs</h2>
          <p>{user.name} logged in</p>
          <button type='button' onClick={handleLogout}>logout</button>
          <Togglable buttonLabel='create new blog' >
            <BlogForm createBlog={createBlog} />
          </Togglable>
          <BlogList
            blogs={blogs.toSorted((a, b) => b.likes - a.likes)}
            handleLike={handleLike}
            handleRemove={handleRemove}
            user={user}
          />
          {notification()}
        </div>
      )}
    </div>
  )
}

export default App
