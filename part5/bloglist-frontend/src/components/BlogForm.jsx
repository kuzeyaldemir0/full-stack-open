import { useState } from "react"
import blogService from '../services/blogs'

const BlogForm = ({ setBlogs, setMessage }) => {
    const [title, setTitle] = useState('')
    const [author, setAuthor] = useState('')
    const [url, setUrl] = useState('')

    const handleBlogCreate = async (event) => {
        event.preventDefault()

        try {
            const savedBlog = await blogService.create({ title, author, url })
            setBlogs(prev => prev.concat(savedBlog))
            setTitle('')
            setAuthor('')
            setUrl('')
            setMessage('A new blog has been added!')
            setTimeout(() => {
                setMessage('')
            }, 3000)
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