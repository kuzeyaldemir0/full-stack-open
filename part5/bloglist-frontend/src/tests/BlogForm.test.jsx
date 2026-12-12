import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from '../components/BlogForm'

test('submitting the form calls createBlog with the entered title, author, and URL', async () => {
  const user = userEvent.setup()
  const createBlog = vi.fn()
  const blog = {
    title: 'Testing React forms',
    author: 'Kuzey',
    url: 'https://example.com/forms'
  }
  render(<BlogForm createBlog={createBlog} />)

  await user.type(screen.getByLabelText('title:'), blog.title)
  await user.type(screen.getByLabelText('author:'), blog.author)
  await user.type(screen.getByLabelText('url:'), blog.url)
  await user.click(screen.getByRole('button', { name: 'create' }))

  expect(createBlog.mock.calls).toHaveLength(1)
  expect(createBlog.mock.calls[0][0].title).toBe(blog.title)
  expect(createBlog.mock.calls[0][0].author).toBe(blog.author)
  expect(createBlog.mock.calls[0][0].url).toBe(blog.url)
})
