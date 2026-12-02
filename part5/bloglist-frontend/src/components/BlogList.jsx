const BlogList = ({ blogs }) => {
    return (
        <div>
          {blogs.map(blog =>
             <p key={blog.id}> Title: {blog.title} <br/> Author: {blog.author} </p>
          )}
        </div>
    )
}

export default BlogList