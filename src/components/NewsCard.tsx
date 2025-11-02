import React from 'react'
import { motion } from "framer-motion";
import Image from "next/image";
import {headlines} from "../types"

export default function NewsCard({headline}: {headline: headlines}) {
  return (
    <motion.div 
    initial={{ opacity: 0 , translateY:"120px",}}
    whileInView={{ opacity: 1, translateY:"0", transition: { duration: 0.5 } }}
    whileHover={{boxShadow:"0 0 5px 4px rgba(0,0,0,0.1)", scale: 1.02 }}
    className="flex flex-col justify-center items-center gap-2.5 p-4 border  border-gray-300 rounded bg-white dark:bg-gray-800">
      <div className="relative w-full aspect-[4/3] max-h-100 rounded overflow-hidden bg-gray-200">
        <Image
          id="news-image"
          src={headline.urlToImage || '/img_placeholder.png'}
          alt={headline.title.slice(0,20)+'...' || "News Image"}
          fill
          className='max-w-[768px]'
          sizes="(max-width: 768px) 100vw, 33vw"
          loading='eager'
        />
      </div>
      <h2 className='text-justify font-bold h-18 line-clamp-5 overflow-ellipsis'>{headline.title}</h2>
      <p className='text-sm text-gray-500 text-left w-full'>Source: {headline.source.name}</p>
      <p className='text-sm text-gray-500 text-left w-full'>Published at: {headline.publishedAt}</p>
      <motion.button whileHover={{ scale: 1.05 }} className="w-full bg-blue-500 text-white rounded hover:bg-blue-600">
        <a href={headline.url}
        target="_blank"
        rel="noopener noreferrer"
        className='apperance-none px-4 py-2 w-full h-full block text-center'
        >Read More</a>
      </motion.button>
    </motion.div>
  )
}

