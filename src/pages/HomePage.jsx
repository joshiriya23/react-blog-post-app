import { useState, useMemo } from "react";
import Header from "../components/Header";
import PostCard from "../components/PostCard";
import postsData from "../data/posts.json";

function HomePage({ navigate }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return postsData;
    return postsData.filter((post) => {
      const inTitle = post.title.toLowerCase().includes(q);
      const inDesc = post.description.toLowerCase().includes(q);
      const inAuthor = post.author.toLowerCase().includes(q);
      const inTags = post.tags.some((t) => t.toLowerCase().includes(q));
      return inTitle || inDesc || inAuthor || inTags;
    });
  }, [searchQuery]);

  return (
    <div className="page home-page">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} navigate={navigate} />

      <main className="main-content">
        <div className="home-hero">
          <p className="home-hero__eyebrow">Latest writing</p>
          <h1 className="home-hero__title">
            Ideas worth
            <br />
            <em>reading.</em>
          </h1>
          <p className="home-hero__sub">
            {postsData.length} posts · {searchQuery ? `${filteredPosts.length} results` : "All topics"}
          </p>
        </div>

        {searchQuery && (
          <div className="search-status">
            {filteredPosts.length === 0 ? (
              <span>No posts match "<strong>{searchQuery}</strong>"</span>
            ) : (
              <span>
                {filteredPosts.length} result{filteredPosts.length !== 1 ? "s" : ""} for "
                <strong>{searchQuery}</strong>"
              </span>
            )}
          </div>
        )}

        {filteredPosts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">◎</div>
            <p>No posts found. Try a different search.</p>
          </div>
        ) : (
          <div className="posts-grid">
            {filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                navigate={navigate}
                searchQuery={searchQuery}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default HomePage;
