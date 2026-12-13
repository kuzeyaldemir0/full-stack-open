import { useState } from "react";
import { TextField, Button } from "@mui/material";

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [url, setUrl] = useState("");

  const handleBlogCreate = async (event) => {
    event.preventDefault();

    try {
      await createBlog({ title, author, url });
      setTitle("");
      setAuthor("");
      setUrl("");
    } catch (error) {
      console.error("Error creating blog", error);
    }
  };

  const divStyle = {
    margin: 20,
  };

  return (
    <div>
      <form onSubmit={handleBlogCreate}>
        <div style={divStyle}>
          <h2>create a new blog</h2>
        </div>
        <div style={divStyle}>
          <TextField
            variant="filled"
            label="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </div>
        <div style={divStyle}>
          <TextField
            variant="filled"
            label="author"
            value={author}
            onChange={(event) => {
              setAuthor(event.target.value);
            }}
          />
        </div>
        <div style={divStyle}>
          <TextField
            variant="filled"
            label="url"
            value={url}
            onChange={(event) => {
              setUrl(event.target.value);
            }}
          />
        </div>
        <div style={divStyle}>
          <Button variant="contained" type="submit">
            create
          </Button>
        </div>
      </form>
    </div>
  );
};

export default BlogForm;
