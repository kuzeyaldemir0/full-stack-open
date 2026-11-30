const supertest = require('supertest')
const { describe, test, beforeEach, after } = require('node:test')
const assert = require('node:assert')
const bcrypt = require('bcrypt')
const mongoose = require('mongoose')
const app = require('../app')
const User = require('../models/user')
const helper = require('./test_helper')

const api = supertest(app)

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