import { useState } from 'react'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const handleBlogCreate = async (event) => {
    event.preventDefault()

    try {
      await createBlog({ title, author, url })
      setTitle('')
      setAuthor('')
      setUrl('')
    } catch (error) {
      console.error('Error creating blog', error)
    }
  }

  return (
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
}

export default BlogForm
