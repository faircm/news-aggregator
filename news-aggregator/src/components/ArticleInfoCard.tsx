import type { ArticleInfo } from "../types/ArticleInfo";

type ArticleInfoCardProps = {
    articleInfo: ArticleInfo;
    onSelectArticle: (uuid: string) => void;
};

export function ArticleInfoCard({ articleInfo, onSelectArticle }: ArticleInfoCardProps) {
return (<article className="article-info-card">
    <h2><a href="#article" onClick={(e) => { e.preventDefault(); onSelectArticle(articleInfo.uuid);}}>{articleInfo.title}</a></h2>
    <h4>{articleInfo.publisher}</h4>
    <h4>{articleInfo.published_at}</h4>
</article>
);
}
