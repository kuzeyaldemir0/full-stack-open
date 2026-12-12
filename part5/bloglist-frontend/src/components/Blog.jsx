import blogService from '../services/blogs'

const Blog = ({ blog, user, handleLike, handleRemove }) => {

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

  if (!blog) {
    return <p>loading...</p>
  }

  return (
    <div>
      <h2>{blog.author}: {blog.title} </h2>
      <p>
        <a href={blog.url} />
      </p>
      <p>
        {blog.likes} likes 
        {user && (
        <button onClick={() => handleLike(blog)}>like</button>
        )}
      </p>
      <p>Added by {blog.user.name} </p>
      {user && blog.user.username === user.username &&
        <button onClick={handleRemoveButton}>remove</button>
      }
    </div>
  )
}

export default Blog
