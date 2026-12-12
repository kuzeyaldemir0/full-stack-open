import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from '../components/Blog'

describe('Blog', () => {
  const mockUser = { username: 'kuzey' }
  const mockBlog = {
    title: 'make world better',
    author: 'me',
    url: 'www.google.com',
    likes: 0,
    user: mockUser
  }

  let user
  let handleLike

  beforeEach(() => {
    user = userEvent.setup()
    handleLike = vi.fn()
    render(<Blog blog={mockBlog} handleLike={handleLike} handleRemove={vi.fn()} user={mockUser} />)
  })

  test('renders title and author but omits URL and likes by default', () => {
    expect(screen.getByText(`${mockBlog.title} by ${mockBlog.author}`)).toBeVisible()
    expect(screen.queryByText(mockBlog.url, { exact: false })).toBeNull()
    expect(screen.queryByText(`likes: ${mockBlog.likes}`)).toBeNull()
  })

  test('shows URL and likes when view is clicked', async () => {
    await user.click(screen.getByRole('button', { name: 'view' }))

    expect(screen.getByText(mockBlog.url, { exact: false })).toBeVisible()
    expect(screen.getByText(`likes: ${mockBlog.likes}`)).toBeVisible()
  })

  test('calls the like handler twice when like is clicked twice', async () => {
    await user.click(screen.getByRole('button', { name: 'view' }))

    const likeButton = screen.getByRole('button', { name: 'like' })
    await user.click(likeButton)
    await user.click(likeButton)

    expect(handleLike.mock.calls).toHaveLength(2)
  })
})
