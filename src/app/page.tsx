'use client'
import {useState, useEffect} from "react";
import SearchBar from "@/components/SearchBar";
import FilterBar from "@/components/FilterBar";
import NewsCard from "@/components/NewsCard";
import {headlines } from "@/types";
import getTopHeadlines from "@/services/getTopHeadlines";
import filterArticles from '@/services/filterArticles';
import searchArticles from "@/services/searchArticles";
import { Network } from "inspector/promises";
// import { getHeadlines } from "@/services/testServices";
export default function Home() {
  const [newsItems, setNewsItems] = useState<headlines[]>([]);
  const [query, setQuery] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(()=>{
    let mounted = true;
    const fetchNews = async ()=>{
      try{
        if( category !== ""){
          const news = await filterArticles(category) as unknown as headlines[];
          setNewsItems(news);
        }else{
          const news = await getTopHeadlines() as headlines[];
          setNewsItems(news);
        }
      }catch(err){
        setError("Failed to fetch news articles.");
      }
      finally{
        if(mounted) setLoading(false);
      }
    }
    fetchNews();
    return ()=>{ mounted = false;};
  }, [category]);
  useEffect(()=>{
    let mounted = true;
    const id = setTimeout(()=>{
        (async ()=>{
          try{
            if(query.trim.length > 1 || query !== ""){
              const news = await searchArticles(query) as unknown as headlines[];
              setNewsItems(news);
            }
            else{
              const news = await getTopHeadlines() as headlines[];
              setNewsItems(news);
            }
          }catch(err){
            setError("Failed to fetch news articles.");
          }
          finally{ if(mounted) setLoading(false); }
        })(); 
      }, 800);
    return ()=> {clearTimeout(id); mounted = false;};
  }, [query]);
  
  if(loading){
    return (
      <div className="flex flex-col min-h-screen w-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-32 w-32"></div>
        <p className="mt-4 text-gray-500">Loading news...</p>
      </div>
    );
  }
  if(error){
    return (
      <div className="flex flex-col min-h-screen w-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <p className="mt-4 text-red-500">{error}</p>
      </div>
    );
  }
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
      {Array.isArray(newsItems) && newsItems.length > 0 && !loading ? newsItems.map((itm, idx)=>(
        <NewsCard key={idx} headline={itm}/>
      )): <div className="min-w-full h-full blick place-content-center text-center text-red-500">News articles not available! </div>}
        
      </main>
    </section>
  );
}
