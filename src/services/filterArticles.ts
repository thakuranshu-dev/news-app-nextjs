import { headlines } from "@/types";
export default async function(category: string) {
  const key = process.env.NEXT_PUBLIC_API_KEY;
  const res = await fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${encodeURIComponent(category)}&apiKey=${key}`);
  const data = await res.json();
  return data.articles as headlines[];
}
// https://newsapi.org/v2/top-headlines?country=us&category=%7bcategory%7d&apiKey=YOUR_API_KEY