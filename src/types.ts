export type news = {
  author: string;
  title: string;
  description: string;
  urlToImage: string;
  url: string;
  publishedAt: string;
  content: string;
  source: {
    name: string;
  }
}

export type headlines = {
  title: string;
  urlToImage: string;
  url: string;
  source: {
    name: string;
  }
  publishedAt: string;
}