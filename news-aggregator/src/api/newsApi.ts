import type { ArticleInfo } from '../types/ArticleInfo';
const API_URL = 'https://api.freenewsapi.io/v1/';
type FetchNewsArticlesResponse = {
    data: ArticleInfo[];
}

export const fetchNewsArticles = async (): Promise<ArticleInfo[]> => {
    try {
    const res = await fetch(`${API_URL}news?language=en&country=ca&topic=world&order_by=recent`);
    if (!res.ok) {
        throw new Error(`Error" ${res.status}: ${res.statusText}`);
    }
    const json: FetchNewsArticlesResponse = await res.json();
    return json.data; // article array in data property
    } catch (error){
        console.error(`Error fetching articles: ${error}`);
        throw error;
    }
}