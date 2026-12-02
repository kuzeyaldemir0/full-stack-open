import { useState } from "react"
import loginService from "../services/login"
import blogService from "../services/blogs"


const LoginForm = ({ setUser, setMessage }) => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = async (event) => {
        event.preventDefault()
        
        try {
            const signedUser = await loginService.login({ username, password })

            window.localStorage.setItem(
                'loggedUser', JSON.stringify(signedUser)
            )
            blogService.setToken(signedUser.token)
            setUser(signedUser)
            setMessage(`${username} logged in successfully`)
            setUsername('')
            setPassword('')
            setTimeout(() => {
                setMessage('')
            }, 3000)
        } catch (error) {
            console.log('Error logging in', error)
        }
    }   

    return (
      <form onSubmit={handleLogin}>
        <div>
            <label>
            username
            <input
                type='text'
                value={username}
                onChange={({ target }) => setUsername(target.value)}
            />
            </label>
        </div>
        <div>
            <label>
            password
            <input
                type='text'
                value={password}
                onChange={({ target }) => setPassword(target.value)}
            />
            </label>
        </div>
        <button type='submit'>login</button>
      </form>
    )
}

export default LoginForm