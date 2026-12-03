const blogRouter = require('express').Router()
const Blog = require('../models/blog')
const middleware = require('../utils/middleware')


blogRouter.get('/', async (request, response) => {
  const blogs = await Blog
    .find({})
    .populate('user', { username: 1, name: 1 })

  response.json(blogs)
})

blogRouter.post('/', middleware.userExtractor, async (request, response) => {
  const body = request.body
  const user = request.user

  const blog = new Blog({
    title: body.title,
    author: body.author,
    url: body.url,
    likes: (body.likes === undefined
      ? 0
      : body.likes),
    user: user._id
  })
  
  const savedBlog = await blog.save()
  await savedBlog.populate('user', { username: 1, name: 1 })
  user.blogs = user.blogs.concat(blog._id)
  await user.save()
  response.status(201).json(savedBlog)
})

blogRouter.delete('/:id', middleware.userExtractor, async (request, response) => {
  const id = request.params.id
  const blog = await Blog.findById(id)
  if (!blog) {
    return response.status(404).json({ error: 'blog doesn`t exist' })
  }
  
  const user = request.user
  if (blog.user._id.toString() === user._id.toString()) {
    await Blog.findByIdAndDelete(id)
    response.status(204).end()
  }
  else {
    // token is valid but it's someone else's
    response.status(401).json({ error: 'only the user who added it can delete a blog'})
  }
})

blogRouter.get('/:id', async (request, response) => {
  const blog = await Blog
    .findById(request.params.id)
    .populate('user', { username: 1, name: 1 })

  if (blog) {
    response.status(200).json(blog)
  } else {
    response.status(404).end()
  }
})

blogRouter.put('/:id', async (request, response) => {
  const { likes } = request.body

  const blogToUpdate = await Blog
    .findById(request.params.id)
    .populate('user', { username: 1, name: 1 })
  
  if (!blogToUpdate) {
    response.status(404).end()
  }
  else {
    blogToUpdate.likes = likes
    await blogToUpdate.save()
    response.json(blogToUpdate)
  }
})

module.exports = blogRouter