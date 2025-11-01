'use client'
import {useState, useEffect} from "react";
import SearchBar from "@/components/SearchBar";
import FilterBar from "@/components/FilterBar";
import NewsCard from "@/components/NewsCard";
import {headlines } from "@/types";
import getTopHeadlines from "@/services/getTopHeadlines";
import filterArticles from '@/services/filterArticles';
import searchArticles from "@/services/searchArticles";
// import { getHeadlines } from "@/services/testServices";
export default function Home() {
  const [newsItems, setNewsItems] = useState<headlines[]>([]);
  const [query, setQuery] = useState<string>("");
  const [category, setCategory] = useState<string>("");

  useEffect(()=>{
    const fetchNews = async ()=>{
      if( category !== ""){
        const news = await filterArticles(category) as unknown as headlines[];
        setNewsItems(news);
      }else{
        const news = await getTopHeadlines() as headlines[];
        setNewsItems(news);
      }
    }
    fetchNews();
  }, [category]);
  useEffect(()=>{
    const id = setTimeout(()=>{
      if(query.length > 1 || query !== ""){
        (async ()=>{
          const news = await searchArticles(query) as unknown as headlines[];
            setNewsItems(news);
        })(); 
      }
    }, 800);
    return ()=> clearTimeout(id);
  }, [query]);
  
  return (
    <section id="home"
    className="flex flex-col min-h-screen w-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black relative">
      <header className="inline-flex w-full h-12 items-center justify-between px-16 absolute top-0 left-0 bg-blue-300 dark:bg-black">
        <div className="text-3xl font-extrabold">LOGO</div>
        <div className="inline-flex gap-4 items-center">
          <FilterBar category={category} setter={setCategory}/>
          <SearchBar querySetter={setQuery}/>
        </div>
      </header>
      <main className="min-h-screen w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:p-20 p-4 bg-white dark:bg-black sm:items-start">
      {Array.isArray(newsItems) && newsItems.length > 0 ?newsItems.map((itm, idx)=>(
        <NewsCard key={idx} headline={itm}/>
      )): <div>No news available at this moment</div>}
        
      </main>
    </section>
  );
}
