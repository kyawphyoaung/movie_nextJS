import { Button } from "@/components/ui/button"
import type { MovieType } from "@/types/global";
import Movie from "@/components/movie";

async function fetchTrending(): Promise<MovieType[]> {
  const res = await fetch("https://api.themoviedb.org/3/trending/movie/day", {
    headers: {
      "Authorization": `Bearer ${process.env.TMDB_API_KEY}`
    }
  });
  const data = await res.json();
  return data.results;
}

async function fetchPopular(): Promise<MovieType[]> {
  const res = await fetch("https://api.themoviedb.org/3/movie/popular", {
    headers: {
      "Authorization": `Bearer ${process.env.TMDB_API_KEY}`
    }
  });
  const data = await res.json();
  return data.results;
}

export default async function Home() {
  const trending = await fetchTrending();
  const popular = await fetchPopular();
  return (
    <div>
      <h2 className="text-lg font-bold mb-4 pb-4 border-b">Trending this week</h2>
      <div className="flex flex-wrap gap-4">
        {trending.map(movie => {
          return (
            <Movie key={movie.id} movie={movie} />
          )
        })}
      </div>

      <h2 className="text-lg font-bold my-4 pb-4 border-b">Popular</h2>
      <div className="flex flex-wrap gap-4">
        {popular.map(movie => {
          return (
            <Movie key={movie.id} movie={movie} />
          )
        })}
      </div>
    </div>
  )
}