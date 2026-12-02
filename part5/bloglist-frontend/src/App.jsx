import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const [message, setMessage] = useState('')

  const handleLogin = async (event) => {
    event.preventDefault()
    
    try {
      const signedUser = await loginService.login({ username, password })

      window.localStorage.setItem(
        'loggedUser', JSON.stringify(signedUser)
      )
      blogService.setToken(signedUser.token)
      setUser(signedUser)
      setUsername('')
      setPassword('')
    } catch (error) {
      console.log('Error logging in', error)
      setMessage('Invalid username or password')
      setTimeout(() => {
        setMessage('')
      }, 3000)
    }
  }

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

  const loginForm = () => (
    <form onSubmit={handleLogin}>
      <div>
        <label>
          username
          <input
            type='text'
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          password
          <input
            type='text'
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
        </label>
      </div>
      <button type='submit'>login</button>
    </form>
  )

  const blogList = () => (
    <div>
      <h2>blogs</h2>
      {blogs.map(blog => <Blog key={blog.id} blog={blog} />)}
    </div>
  )

  const handleLogout = () => {
    setUser(null)
    window.localStorage.removeItem('loggedUser')
  }

  const handleBlogCreate = async (event) => {
    event.preventDefault()

    try {
      const savedBlog = await blogService.create({ title, author, url })
      setBlogs(prev => prev.concat(savedBlog))
      setTitle('')
      setAuthor('')
      setUrl('')
      setMessage('A BLOG IS ADDED!!!')
      setTimeout(() => {
        setMessage('')
      }, 3000)
    } catch (error) {
      console.error('Error creating blog', error)
    }
  }

  const addBlogForm = () => (
    <div>
      <h2>create a new blog</h2>
      <form onSubmit={handleBlogCreate}>
        <div>
          <label>
            title:
            <input value={title} onChange={(event) => setTitle(event.target.value)} />
          </label> <br/>
          <label>
            author:
            <input value={author} onChange={(event) => {setAuthor(event.target.value)}} />
          </label> <br/>
          <label>
            url:
            <input value={url} onChange={(event) => {setUrl(event.target.value)}} />
          </label> <br/>
        </div>
        <button type='submit' >create</button>
      </form>
    </div>
  )

  const notification = () => {
    if (message !== '') {
      return <h3>{message}</h3>
    }
  }

  return (
    <div>
      {!user && loginForm()}
      {user && (
        <div>
          <p>{user.name} logged in</p>
          <button type='button' onClick={handleLogout}>logout</button>
          {addBlogForm()}
          {blogList()}
          {notification()}
        </div>
      )}
    </div>
  )
}

export default App