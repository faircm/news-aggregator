import type { ArticleInfo } from "../types/ArticleInfo";
import { ArticleInfoCard } from "./ArticleInfoCard";

type ArticleGridProps = {
    articles: ArticleInfo[];
    onSelectArticle: (uuid: string) => void;
};

export function ArticleGrid({ articles, onSelectArticle }: ArticleGridProps) {
return (
    <div className="article-grid">
        {articles.map((article) => (
            <ArticleInfoCard key={article.uuid} articleInfo={article} onSelectArticle={onSelectArticle} />
        ))}
    </div>
);
}
