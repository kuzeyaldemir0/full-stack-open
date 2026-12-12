import { useParams, Link } from 'react-router-dom'
import blogService from '../services/blogs'

const Blog = ({ blogs, user, handleLike }) => {
  const id = useParams().id
  const blog = blogs.find(n => n.id === id)

  if (!blog) {
    return <p>loading...</p>
  }

  return (
    <div>
      <h2>{blog.author}: {blog.title} </h2>
      <p>
        <Link to={blog.url}>{blog.url} </Link>
      </p>
      <p>
        {blog.likes} likes 
        {user && (
        <button onClick={() => handleLike(blog)}>like</button>
        )}
      </p>
      <p>Added by {blog.user.name} </p>
    </div>
  )
}

export default Blog