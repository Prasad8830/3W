import './Post.css';

export default function Post({ post, token }) {
  return (
    <article className="card post">
      <div className="post-header">
        <div className="avatar" aria-hidden="true" />
        <div>
          <div className="post-author">{post.authorUsername}</div>
          <div className="post-location">Just now</div>
        </div>
      </div>
      <p className="post-text">{post.text}</p>
      {post.imageUrl && (
        <div className="post-image" style={{ backgroundImage: `url(${post.imageUrl})` }} />
      )}
      <div className="post-stats">
        <span>❤ {post.likes?.length || 0} Likes</span>
        <span>{post.comments?.length || 0} Comments</span>
      </div>
      <div className="post-actions">
        <button type="button">Like</button>
        <button type="button">Comments</button>
        <button type="button">Share</button>
      </div>
      {post.comments && post.comments.length > 0 && (
        <div className="post-comments-list">
          {post.comments.map((comment, idx) => (
            <div key={idx} className="comment-item">
              <span className="comment-author">{comment.username}</span>
              <span className="comment-text">{comment.text}</span>
            </div>
          ))}
        </div>
      )}
      <div className="post-comment">
        <div className="avatar" aria-hidden="true" />
        <input type="text" placeholder="Write a comment..." />
        <button type="button" className="send">➤</button>
      </div>
    </article>
  );
}
