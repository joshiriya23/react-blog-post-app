import authorsData from "../data/authors.json";

function PostCard({ post, navigate, searchQuery = "" }) {
  const author = authorsData[post.author];

  const highlight = (text) => {
    if (!searchQuery.trim()) return text;
    const regex = new RegExp(`(${searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <mark key={i} className="highlight">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  const handleAuthorClick = (e) => {
    e.preventDefault();
    if (author) {
      navigate(`#/author/${author.slug}`);
    }
  };

  return (
    <article className="post-card">
      <div className="post-card__accent" style={{ background: author?.color || "#888" }} />
      <div className="post-card__body">
        <div className="post-card__meta-top">
          <span className="post-card__date">{post.date}</span>
          <span className="post-card__read-time">{post.readTime} read</span>
        </div>

        <h2 className="post-card__title">{highlight(post.title)}</h2>
        <p className="post-card__description">{highlight(post.description)}</p>

        <div className="post-card__tags">
          {post.tags.map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>

        <div className="post-card__footer">
          <button className="author-chip" onClick={handleAuthorClick}>
            <span
              className="author-chip__avatar"
              style={{ background: author?.color || "#888" }}
            >
              {author?.avatar || post.author[0]}
            </span>
            <span className="author-chip__name">{highlight(post.author)}</span>
            <span className="author-chip__role">{author?.role}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
