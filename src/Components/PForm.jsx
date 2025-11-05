export default function PostForm({ post, handleOnChange, handleAddPost }) {
  return (
    <div className="fContainer">
      <h2 className="fTitle">Create a New Post</h2>
      <form className="pForm" onSubmit={handleAddPost}>
        <div className="fGroup">
          <label htmlFor="title">Post Title</label>
          <input
            id="title"
            type="text"
            name="title"
            placeholder="Enter a title of your choosing"
            value={post.title}
            onChange={handleOnChange}
          />
        </div>

        <div className="fGroup">
          <label htmlFor="body">Post Body</label>
          <textarea
            id="body"
            name="body"
            placeholder="Write anything interesting"
            value={post.body}
            onChange={handleOnChange}
          ></textarea>
        </div>

        <div className="fButtons">
          <button type="submit" className="submit-button">
            ➕ Add Post
          </button>
        </div>
      </form>
    </div>
  );
}