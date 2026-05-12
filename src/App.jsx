import { useState } from "react";
import HomePage from "./pages/HomePage";
import AuthorPage from "./pages/AuthorPage";

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash || "#/");

  const navigate = (path) => {
    window.location.hash = path;
    setCurrentPath(path);
  };

  // Simple hash-based router
  window.onhashchange = () => setCurrentPath(window.location.hash);

  const renderPage = () => {
    if (currentPath.startsWith("#/author/")) {
      const slug = currentPath.replace("#/author/", "");
      return <AuthorPage slug={slug} navigate={navigate} />;
    }
    return <HomePage navigate={navigate} />;
  };

  return <div className="app">{renderPage()}</div>;
}

export default App;
