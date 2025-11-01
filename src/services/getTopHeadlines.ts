import { headlines } from "@/types";
export default async function getTopHeadlines() {
  const key = process.env.NEXT_PUBLIC_API_KEY;
  
  const res = await fetch(`https://newsapi.org/v2/top-headlines?country=us&apiKey=${key}`);
  const data = await res.json();
  return data.articles; 
  //Note: NewsAPI returns data in { articles: [] } format
}
// https://newsapi.org/v2/top-headlines?country=us&apiKey=YOUR_API_KEY