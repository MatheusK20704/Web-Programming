export default function PostCard({ post, handleDeletePost }) {
  return (
    <div className="pCard">
      <div className="pCardHeader">
        <h2>{post.title}</h2>
      </div>
      <div className="pCardBody">
        <p>{post.body}</p>
      </div>
      <div className="pCardFooter">
        <button
          className="deleteButton"
          onClick={() => handleDeletePost(post.id)}
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}


