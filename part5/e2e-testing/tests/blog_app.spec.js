const { test, expect, beforeEach, describe } = require('@playwright/test')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'kuzey aldemir',
        username: 'kuzey',
        password: 'myPassword'
      }
    })

    await page.goto('http://localhost:5173')
  })

  test('Log in button is shown', async ({ page }) => {
    await expect(page.getByText('log in')).toBeVisible()
  })

  describe('when the log in button is clicked', () => {
    beforeEach(async ({ page }) => {
      await page.getByRole('button', {name: 'log in'}).click()
    })

    test('user can log in', async ({ page }) => {
      await page.getByLabel('username').fill('kuzey')
      await page.getByLabel('password').fill('myPassword')
      await page.getByRole('button', { name: 'login'}).click()

      await expect(page.getByText('kuzey aldemir logged in')).toBeVisible()
    })

    test('user shouldn\'t login with wrong credentials', async ({ page }) => {
      await page.getByLabel('username').fill('random')
      await page.getByLabel('password').fill('incorrect')

      await page.getByRole('button', { name: 'login'}).click()

      await expect(page.getByText('initialUser logged in')).not.toBeVisible()
    })

    describe('when the user is logged in', () => {
      beforeEach(async ({ page }) => {
        await page.getByLabel('username').fill('kuzey')
        await page.getByLabel('password').fill('myPassword')
        await page.getByRole('button', { name: 'login'}).click()
      })

      test('user can create a note', async ({ page }) => {
        await page.getByRole('button', { name: 'create new blog' }).click()
        await page.getByLabel('title:').fill('playwright')
        await page.getByLabel('author:').fill('me')
        await page.getByLabel('url:').fill('playwright.dev')
        await page.getByRole('button', { name: 'create' }).click()
        await expect(page.getByText('playwright by me')).toBeVisible()
      })

      test('a blog can be liked', async ({ page }) => {
        await page.getByRole('button', { name: 'create new blog' }).click()
        await page.getByLabel('title:').fill('Playwright basics')
        await page.getByLabel('author:').fill('me')
        await page.getByLabel('url:').fill('https://playwright.dev')
        await page.getByRole('button', { name: 'create', exact: true }).click()

        await page.getByRole('button', { name: 'view' }).click()
        await expect(page.getByText('likes: 0', { exact: true })).toBeVisible()

        await page.getByRole('button', { name: 'like', exact: true }).click()
        await expect(page.getByText('likes: 1', { exact: true })).toBeVisible()
      })
    })
  })
})