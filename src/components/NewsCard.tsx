import React from 'react'
import Image from "next/image";
import {headlines} from "../types"

export default function NewsCard({headline}: {headline: headlines}) {
  if (!headline) {
    return <div>No news available at this moment</div>;
  }
  return (
    <div className="flex flex-col justify-center items-center gap-2.5 p-4 border rounded bg-white dark:bg-gray-800">
      <div className="relative w-full aspect-[4/3] max-h-100 rounded overflow-hidden bg-gray-200">
        <Image
          id="news-image"
          src={headline.urlToImage || '/img_placeholder.png'}
          alt={headline.title.slice(0,20)+'...' || "News Image"}
          fill
          className='max-w-[768px]'
          sizes="(max-width: 768px) 100vw, 33vw"
          loading='lazy'
        />
      </div>
      <h2 className='text-justify font-bold h-18 line-clamp-5 overflow-ellipsis'>{headline.title}</h2>
      <p className='text-sm text-gray-400 text-left w-full'>Source: {headline.source.name}</p>
      <p className='text-sm text-gray-400 text-left w-full'>Published at: {headline.publishedAt}</p>
      <button className="w-full bg-blue-500 text-white rounded hover:bg-blue-600">
        <a href={headline.url}
        target="_blank"
        rel="noopener noreferrer"
        className='apperance-none px-4 py-2 w-full h-full block text-center'
        >Read More</a>
      </button>
    </div>
  )
}

