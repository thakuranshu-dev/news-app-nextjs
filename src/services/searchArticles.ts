import { headlines } from "../types";
export default async function searchArticles(query: string) {
  const key = process.env.NEXT_PUBLIC_API_KEY;
  const res = await fetch(`https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&apiKey=${key}`);
  const data = await res.json();
  return data.articles as headlines[];
}
// https://newsapi.org/v2/everything?q=%7bquery%7d&apiKey=YOUR_API_KEY