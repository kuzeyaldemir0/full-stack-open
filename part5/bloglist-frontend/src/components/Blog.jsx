import { useState } from 'react'
import blogService from '../services/blogs'

const Blog = ({ blog, handleLike, handleRemove, user }) => {
  const blogStyle = {
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginTop: 5,
    marginBottom: 5
  }

  const [detailedView, setView] = useState(false)

  const handleView = () => {
    setView(true)
  }

  const handleHide = () => {
    setView(false)
  }

  const handleLikeButton = async () => {
    try {
      const updatedBlog = { ...blog, likes: blog.likes + 1 }
      const returnedBlog = await blogService.update(updatedBlog)
      handleLike(returnedBlog)
    } catch (error) {
      console.error('Error liking a blog', error)
    }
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

  if (!detailedView) {
    return (
      <div style={blogStyle}>
        <span>{blog.title} by {blog.author} </span> <button onClick={handleView}>view</button>
      </div>
    )
  }
  return (
    <div style={blogStyle}>
      <span>title: {blog.title} </span> <button onClick={handleHide}>hide</button>
      <p>url: {blog.url}</p>
      <p>author: {blog.author}</p>
      <p>who added: {blog.user.name} </p>
      <span>likes: {blog.likes} </span> <button onClick={handleLikeButton}>like</button>
      <div>
        {user.username === blog.user.username
          ? <button onClick={handleRemoveButton}>Remove the blog</button>
          : <p>You didn't add this blog</p>
        }
      </div>
    </div>
  )
}

export default Blog