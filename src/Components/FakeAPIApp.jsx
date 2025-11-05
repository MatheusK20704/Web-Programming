import { useEffect, useState } from "react";
import PostForm from "./PForm";
import PostsContainer from "./PContainer";
import Loader from "./Loading";

export default function FakeApiApp() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newPost, setNewPost] = useState({ title: "", body: "" });
  const [error, setError] = useState("error");
  const URL = "https://jsonplaceholder.typicode.com/posts";

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const res = await fetch(URL);
        if (!res.ok) throw new Error("Failed to get your posts");
        const data = await res.json();
        setPosts(data.sort((a, b) => b.id - a.id));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setNewPost((p) => ({ ...p, [name]: value }));
  };

  const handleAddPost = (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.body) return setError("Title and body have to be input!");
    if (posts.some((p) => p.title === newPost.title)) return setError("This title is a duplicate");

    const id = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;
    setPosts([{ ...newPost, id, userId: 1 }, ...posts]);
    setNewPost({ title: "", body: "" });
    setError("");
  };

  const handleDeletePost = (id) => {
    if (!window.confirm("Delete this post?")) return;
    setPosts(posts.filter(p => p.id !== id));
  };

  return (
    <div>
      <PostForm
        post={newPost}
        handleOnChange={handleOnChange}
        handleAddPost={handleAddPost}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading ? (
        <Loader />
      ) : (
        <PostsContainer data={posts} handleDeletePost={handleDeletePost} />
      )}
    </div>
  );
}