import { useEffect, useState } from 'react';
import Post from './Post';
import './Feed.css';
import { postsAPI } from '../services/api';

export default function Feed({ token }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const data = await postsAPI.getFeed();
      setPosts(data);
    } catch (err) {
      console.error('Failed to fetch posts:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="feed"><p>Loading posts...</p></div>;

  return (
    <section className="feed">
      {posts.length === 0 ? (
        <p>No posts yet. Be the first to post!</p>
      ) : (
        posts.map((post) => (
          <Post key={post._id} post={post} token={token} />
        ))
      )}
    </section>
  );
}
