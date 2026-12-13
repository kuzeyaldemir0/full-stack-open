import { useState } from "react";
import loginService from "../services/login";
import blogService from "../services/blogs";
import { useNavigate } from "react-router-dom";
import { TextField, Button } from "@mui/material";

const LoginForm = ({ setUser }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const divStyle = {
    margin: 20,
  };

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const signedUser = await loginService.login({ username, password });

      window.localStorage.setItem("loggedUser", JSON.stringify(signedUser));
      blogService.setToken(signedUser.token);
      setUser(signedUser);
      setUsername("");
      setPassword("");
      navigate("/");
    } catch (error) {
      console.log("Error logging in", error);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <div style={divStyle}>
        <h2>Log in to application</h2>
      </div>
      <div style={divStyle}>
        <TextField
          variant="standard"
          label="username"
          type="text"
          value={username}
          onChange={({ target }) => setUsername(target.value)}
        />
      </div>
      <div style={divStyle}>
        <TextField
          variant="standard"
          label="password"
          type="text"
          value={password}
          onChange={({ target }) => setPassword(target.value)}
        />
      </div>
      <div style={divStyle}>
        <Button variant="contained" type="submit">
          login
        </Button>
      </div>
    </form>
  );
};

export default LoginForm;
