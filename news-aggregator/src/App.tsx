import { useEffect, useState } from "react";
import type { ArticleInfo } from "./types/ArticleInfo";
//import type { NewsArticle } from "./types/NewsArticle";
import { ArticleGrid } from "./components/ArticleGrid";
//import { ArticleInfoCard } from "./components/ArticleInfoCard";
import { fetchNewsArticles } from "./api/newsApi";

export function App() {
  const [articles, setArticles] = useState<ArticleInfo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedUuid, setSelectedUuid] = useState<string | null>(null);

  useEffect(() => {
    const loadArticles = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchNewsArticles();
        setArticles(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadArticles();
  }, []);

  const handleSelectArticle = (uuid: string) => {
    setSelectedUuid(uuid);
  };

  if (error) {
    return (
      <main>
        <h3>Error: {error}</h3>
      </main>
    );
  }

  if (isLoading) {
    return (
      <main>
        <h3>Loading articles</h3>
      </main>
    );
  } else {
    return (
      <main>
        {selectedUuid ? (
          <section>
            <button type="button" onClick={() => setSelectedUuid(null)}>
              ← Back
            </button>
          </section>
        ) : (
          <ArticleGrid
            articles={articles}
            onSelectArticle={handleSelectArticle}
          />
        )}
      </main>
    );
  }
}

export default App;
