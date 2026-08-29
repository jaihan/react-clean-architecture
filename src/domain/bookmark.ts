import { IArticle } from "./article";

export type IBookmark = {
  articles: IArticle[];
};

export function addItem(bookmark: IBookmark, articles: IArticle): IBookmark {
  return { ...bookmark, articles: [...bookmark.articles, articles] };
}

export function removeItem(id: string, bookmark: IBookmark): IBookmark {
  return {
    ...bookmark,
    articles: bookmark?.articles?.filter((article) => article.id !== id),
  };
}
