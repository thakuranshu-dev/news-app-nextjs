import { headlines } from "@/types";
import data from "@/lib/data";
export async function getHeadlines() {
  // Simulating an async operation, e.g., fetching from an API
  return new Promise<headlines[]>( (resolve) => { 
    setTimeout(() => {
      resolve(data.articles as headlines[]);
    }, 1000); // Simulated delay of 1 second
  }
  );
}