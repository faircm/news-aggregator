import type { ArticleInfo } from "../types/ArticleInfo";

type ArticleInfoCardProps = {
    articleInfo: ArticleInfo;
    onSelectArticle: (uuid: string) => void;
};

export function ArticleInfoCard({ articleInfo, onSelectArticle }: ArticleInfoCardProps) {
return (<article className="article-info-card">
    <h3><a href="#article" onClick={(e) => { e.preventDefault(); onSelectArticle(articleInfo.uuid);}}>{articleInfo.title}</a></h3>
    <p>{articleInfo.publisher}
    <br/>{articleInfo.published_at}</p>
</article>
);
}
