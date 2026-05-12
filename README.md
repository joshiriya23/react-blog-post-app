# Inkwell — Posts App

A clean, editorial-style blog app built with React + Vite.

## Features
- 📰 **Post feed** — 12 posts displayed as cards with title, description, tags, date, and read time
- 🔍 **Live search** — filters by title, description, author name, and tags simultaneously
- 👤 **Author pages** — dynamic URL routes (`#/author/aria-nakamura`) with bio, stats, and posts
- 🔗 **Clickable authors** — any author name navigates to their dedicated page
- 🎨 **Dark editorial theme** — Playfair Display + DM Sans, per-author color accents

## Project Structure

```
src/
├── data/
│   ├── posts.json       ← 12 posts with title, description, tags, author, date
│   └── authors.json     ← Author profiles (bio, role, location, color, avatar)
├── components/
│   ├── Header.jsx       ← Sticky header with search input
│   └── PostCard.jsx     ← Post card with highlight support
├── pages/
│   ├── HomePage.jsx     ← Feed + search filtering logic
│   └── AuthorPage.jsx   ← Dynamic author profile + their posts
├── App.jsx              ← Hash-based router (#/ and #/author/:slug)
├── main.jsx             ← Entry point
└── index.css            ← Global styles
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Routing

Uses hash-based routing (no server config needed):

| URL | Page |
|-----|------|
| `#/` | Home — all posts + search |
| `#/author/aria-nakamura` | Aria's author page |
| `#/author/dev-sharma` | Dev's author page |
| `#/author/lena-voss` | Lena's author page |
| `#/author/marcus-osei` | Marcus's author page |

## Search Logic

The search input filters posts where the query matches **any** of:
- Post title
- Post description
- Author name
- Tags

Matching text is highlighted inline in the results.

## Adding Content

**New post** — add an object to `src/data/posts.json`:
```json
{
  "id": 13,
  "title": "Your Post Title",
  "description": "A short summary...",
  "tags": ["tag1", "tag2"],
  "author": "Author Name",
  "date": "2025-06-01",
  "readTime": "5 min"
}
```

**New author** — add to `src/data/authors.json`:
```json
"Author Name": {
  "name": "Author Name",
  "slug": "author-name",
  "role": "Job Title",
  "bio": "About them...",
  "location": "City, Country",
  "avatar": "AB",
  "color": "#hex",
  "posts": 0
}
```
