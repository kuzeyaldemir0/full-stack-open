import { useState, useEffect } from "react";
import BlogList from "./components/BlogList";
import blogService from "./services/blogs";
import BlogForm from "./components/BlogForm";
import LoginForm from "./components/loginForm";
import Blog from "./components/Blog";
import { Routes, Route, Link, useNavigate, useMatch } from "react-router-dom";
import { AppBar, Container, Toolbar, Button } from "@mui/material";

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    blogService.getAll().then((blogs) => setBlogs(blogs));
  }, []);

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem("loggedUser");
    if (loggedUserJSON) {
      const savedUser = JSON.parse(loggedUserJSON);
      setUser(savedUser);
      blogService.setToken(savedUser.token);
    }
  }, []);

  const match = useMatch("/blogs/:id");
  const blog = match ? blogs.find((blog) => blog.id === match.params.id) : null;

  const handleLogout = () => {
    setUser(null);
    window.localStorage.removeItem("loggedUser");
  };

  const createBlog = async (blog) => {
    const savedBlog = await blogService.create(blog);
    setBlogs((currentBlogs) => currentBlogs.concat(savedBlog));
    navigate("/");
  };

  const handleRemove = (deletedBlog) => {
    setBlogs(blogs.filter((blog) => blog.id !== deletedBlog.id));
    navigate("/");
  };

  const handleLike = async (likedBlog) => {
    try {
      const updatedBlog = await blogService.update({
        ...likedBlog,
        likes: likedBlog.likes + 1,
      });
      setBlogs((currentBlogs) =>
        currentBlogs.map((blog) =>
          blog.id === updatedBlog.id ? updatedBlog : blog,
        ),
      );
    } catch (error) {
      console.error("Error liking a blog", error);
    }
  };

  const linkStyle = {
    margin: 20,
  };

  const buttonStyle = { "&:hover": { bgcolor: "rgba(255,255,255,0.3)" } };

  return (
    <Container>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" component={Link} to="/" sx={buttonStyle}>
            home
          </Button>
          <Button color="inherit" component={Link} to="/notes" sx={buttonStyle}>
            notes
          </Button>
          <Button
            color="inherit"
            component={Link}
            to="/create"
            sx={buttonStyle}
          >
            new note
          </Button>
        </Toolbar>
      </AppBar>
      <Routes>
        <Route
          path="/"
          element={
            <BlogList blogs={blogs.toSorted((a, b) => b.likes - a.likes)} />
          }
        />
        <Route path="/login" element={<LoginForm setUser={setUser} />} />
        <Route
          path="/blogs/:id"
          element={
            <Blog
              blog={blog}
              user={user}
              handleLike={handleLike}
              handleRemove={handleRemove}
            />
          }
        />
        <Route path="/create" element={<BlogForm createBlog={createBlog} />} />
      </Routes>
    </Container>
  );
};

export default App;
