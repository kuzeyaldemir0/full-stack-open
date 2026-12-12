import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from '../components/Blog'

describe('Single blog page', () => {
  const mockUser = {
    username: 'kuzey',
    name: 'me'
  }
  const mockBlog = {
    title: 'make world better',
    author: 'me',
    url: 'www.google.com',
    likes: 0,
    user: mockUser
  }
  const blogs = [mockBlog]

  let user
  let handleLike
  let handleRemove

  beforeEach(() => {
    user = userEvent.setup()
    handleLike = vi.fn()
    handleRemove = vi.fn()
    render(
      <Blog
        blog={mockBlog}
        user={null}
        handleLike={handleLike}
        handleRemove={handleRemove}
      />
    )
  })
  test('blog information is displayed without buttons for unauthenticated users', async () => {
    expect(screen.getByText(`${mockBlog.author}: ${mockBlog.title}`)).toBeVisible()
  })
})

describe('Single blog page for authenticated users', () => {
  const creator = {
    username: 'kuzey',
    name: 'Kuzey'
  }
  const otherUser = {
    username: 'someoneelse',
    name: 'Someone Else'
  }
  const mockBlog = {
    title: 'make world better',
    author: 'me',
    url: 'www.google.com',
    likes: 0,
    user: creator
  }

  let handleLike
  let handleRemove

  beforeEach(() => {
    handleLike = vi.fn()
    handleRemove = vi.fn()
    render(
      <Blog
        blog={mockBlog}
        user={otherUser}
        handleLike={handleLike}
        handleRemove={handleRemove}
      />
    )
  })

  test('authenticated users who are not the blog\'s creator are shown only the like button', () => {
    expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
    expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
    expect(screen.getAllByRole('button')).toHaveLength(1)
  })
})

describe('Single blog page for the blog\'s creator', () => {
  const creator = {
    username: 'kuzey',
    name: 'Kuzey'
  }
  const mockBlog = {
    title: 'make world better',
    author: 'me',
    url: 'www.google.com',
    likes: 0,
    user: creator
  }

  let handleLike
  let handleRemove

  beforeEach(() => {
    handleLike = vi.fn()
    handleRemove = vi.fn()
    render(
      <Blog
        blog={mockBlog}
        user={creator}
        handleLike={handleLike}
        handleRemove={handleRemove}
      />
    )
  })

  test('the blog\'s creator is also shown the delete button', () => {
    expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'remove' })).toBeVisible()
  })
})
