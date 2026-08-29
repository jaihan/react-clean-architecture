import { IArticle } from "./article";
import { addItem, IBookmark, removeItem } from "./bookmark";

function makeArticle(id: string): IArticle {
  return {
    id,
    type: "article",
    sectionId: "news",
    sectionName: "News",
    webPublicationDate: "2026-01-01",
    webTitle: `Title ${id}`,
    webUrl: `https://example.com/${id}`,
    apiUrl: `https://example.com/api/${id}`,
    isHosted: false,
    pillarId: "pillar",
    pillarName: "Pillar",
    fields: { thumbnail: "", headline: "", body: "" },
    body: "",
  };
}

describe("removeItem", () => {
  it("removes the article with the matching id", () => {
    const bookmark: IBookmark = {
      articles: [makeArticle("1"), makeArticle("2")],
    };

    const updated = removeItem("1", bookmark);

    expect(updated.articles.map((a) => a.id)).toEqual(["2"]);
  });

  it("does not mutate the original bookmark and returns a new reference", () => {
    const bookmark: IBookmark = {
      articles: [makeArticle("1"), makeArticle("2")],
    };

    const updated = removeItem("1", bookmark);

    expect(updated).not.toBe(bookmark);
    expect(bookmark.articles).toHaveLength(2);
  });
});

describe("addItem", () => {
  it("does not mutate the original bookmark and returns a new reference", () => {
    const bookmark: IBookmark = { articles: [makeArticle("1")] };

    const updated = addItem(bookmark, makeArticle("2"));

    expect(updated).not.toBe(bookmark);
    expect(bookmark.articles).toHaveLength(1);
    expect(updated.articles.map((a) => a.id)).toEqual(["1", "2"]);
  });
});
