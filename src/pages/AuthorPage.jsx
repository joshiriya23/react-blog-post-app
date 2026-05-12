import PostCard from "../components/PostCard";
import postsData from "../data/posts.json";
import authorsData from "../data/authors.json";

function AuthorPage({ slug, navigate }) {
  // Find author by slug
  const author = Object.values(authorsData).find((a) => a.slug === slug);

  if (!author) {
    return (
      <div className="page error-page">
        <div className="error-content">
          <span className="error-code">404</span>
          <h1>Author not found</h1>
          <button className="back-btn" onClick={() => navigate("#/")}>
            ← Back to posts
          </button>
        </div>
      </div>
    );
  }

  const authorPosts = postsData.filter((p) => p.author === author.name);
  const allTags = [...new Set(authorPosts.flatMap((p) => p.tags))];

  return (
    <div className="page author-page">
      {/* Minimal nav bar */}
      <nav className="author-nav">
        <button className="back-btn" onClick={() => navigate("#/")}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          All posts
        </button>
        <span className="author-nav__brand" onClick={() => navigate("#/")} role="button">
          Inkwell
        </span>
      </nav>

      <main className="author-main">
        {/* Author Hero */}
        <section className="author-hero">
          <div
            className="author-hero__avatar"
            style={{ background: author.color, boxShadow: `0 0 0 6px ${author.color}33` }}
          >
            {author.avatar}
          </div>
          <div className="author-hero__info">
            <p className="author-hero__role">{author.role}</p>
            <h1 className="author-hero__name">{author.name}</h1>
            <p className="author-hero__location">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {author.location}
            </p>
            <p className="author-hero__bio">{author.bio}</p>

            <div className="author-hero__stats">
              <div className="stat">
                <span className="stat__value">{authorPosts.length}</span>
                <span className="stat__label">Posts</span>
              </div>
              <div className="stat">
                <span className="stat__value">{allTags.length}</span>
                <span className="stat__label">Topics</span>
              </div>
              <div className="stat">
                <span className="stat__value">
                  {authorPosts.reduce((acc, p) => acc + parseInt(p.readTime), 0)}m
                </span>
                <span className="stat__label">Total read</span>
              </div>
            </div>
          </div>

          <div className="author-hero__tag-cloud">
            {allTags.map((tag) => (
              <span key={tag} className="tag tag--author" style={{ borderColor: author.color + "66", color: author.color }}>
                #{tag}
              </span>
            ))}
          </div>
        </section>

        {/* Author's Posts */}
        <section className="author-posts-section">
          <h2 className="section-title">
            Writing by {author.name.split(" ")[0]}
          </h2>
          <div className="posts-grid">
            {authorPosts.map((post) => (
              <PostCard key={post.id} post={post} navigate={navigate} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default AuthorPage;
