const supertest = require('supertest')
const { describe, test, beforeEach, after } = require('node:test')
const assert = require('node:assert')
const bcrypt = require('bcrypt')
const mongoose = require('mongoose')
const app = require('../app')
const User = require('../models/user')
const Blog = require('../models/blog')
const helper = require('./test_helper')

const api = supertest(app)

const initialBlogs = [
  {
    _id: "5a422a851b54a676234d17f7",
    title: "React patterns",
    author: "Michael Chan",
    url: "https://reactpatterns.com/",
    likes: 7,
    __v: 0
  },
  {
    _id: "5a422aa71b54a676234d17f8",
    title: "Go To Statement Considered Harmful",
    author: "Edsger W. Dijkstra",
    url: "http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html",
    likes: 5,
    __v: 0
  },
  {
    _id: "5a422b3a1b54a676234d17f9",
    title: "Canonical string reduction",
    author: "Edsger W. Dijkstra",
    url: "http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html",
    likes: 12,
    __v: 0
  },
  {
    _id: "5a422b891b54a676234d17fa",
    title: "First class tests",
    author: "Robert C. Martin",
    url: "http://blog.cleancoder.com/uncle-bob/2017/05/05/TestDefinitions.htmll",
    likes: 10,
    __v: 0
  },
  {
    _id: "5a422ba71b54a676234d17fb",
    title: "TDD harms architecture",
    author: "Robert C. Martin",
    url: "http://blog.cleancoder.com/uncle-bob/2017/03/03/TDD-Harms-Architecture.html",
    likes: 0,
    __v: 0
  },
  {
    _id: "5a422bc61b54a676234d17fc",
    title: "Type wars",
    author: "Robert C. Martin",
    url: "http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html",
    likes: 2,
    __v: 0
  }
]

describe('when a single user is in the database', () => {
  beforeEach(async () => {
    await User.deleteMany({})
    const passwordHash = await bcrypt.hash('sekret', 10)
    const user = new User({
        username: 'root',
        name: 'initialUser',
        passwordHash: passwordHash
    })
    await user.save()
    
    await Blog.deleteMany({})
    await Blog.insertMany(initialBlogs.map(blog => ({ ...blog, user: user._id })))
    
    const loginResponse = await api
      .post('/api/login')
      .send({ username: 'root', password: 'sekret' })
    token = loginResponse.body.token
  })

  test('adding a new user with proper field values is successful', async () => {
    const newUser = {
      username: 'aldemir',
      name: 'kuzey aldemir',
      password: 'aldemir001'
    }
    const res = await api
      .post('/api/users')
      .send(newUser)
      .expect(201)
      .expect('Content-Type', /application\/json/)
    
    
    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, 2)

    const usernames = usersAtEnd.map(u => u.username)
    assert(usernames.includes(newUser.username))
  })

  test('adding a user with the same username fails', async () => {
    const newUser = {
    username: 'root',
    name: 'second user',
    password: 'newUserPassword',
  }

  const res = await api
    .post('/api/users')
    .send(newUser)
    .expect(400)

  const usersAtEnd = await helper.usersInDb()
  assert(res.body.error.includes('expected `username` to be unique'))
  assert.strictEqual(usersAtEnd.length, 1)
  })

  test('adding a user with a too short username fails', async () => {
    const newUser = {
      username: 'ab',
      name: 'short username',
      password: 'validPassword'
    }

    const res = await api
      .post('/api/users')
      .send(newUser)
      .expect(400)

    const usersAtEnd = await helper.usersInDb()
    assert(res.body.error.includes('Username must be at least 3 chars'))
    assert.strictEqual(usersAtEnd.length, 1)
  })

  test('adding a user without a password fails', async () => {
    const newUser = {
      username: 'nopassword',
      name: 'no password'
    }

    const res = await api
      .post('/api/users')
      .send(newUser)
      .expect(400)

    const usersAtEnd = await helper.usersInDb()
    assert(res.body.error.includes('password is required'))
    assert.strictEqual(usersAtEnd.length, 1)
  })

  test('adding a user with a too short password fails', async () => {
    const newUser = {
      username: 'shortpassword',
      name: 'short password',
      password: 'ab'
    }

    const res = await api
      .post('/api/users')
      .send(newUser)
      .expect(400)

    const usersAtEnd = await helper.usersInDb()
    assert(res.body.error.includes('password must be at least 3 chars'))
    assert.strictEqual(usersAtEnd.length, 1)
  })
})

after (async () => {
  await mongoose.connection.close()
})