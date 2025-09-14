import type { MovieType } from "@/types/global"

const poster = "https://image.tmdb.org/t/p/w185";

export default function Movie({ movie }: { movie: MovieType }) {
    return (
        <div key={movie.id} className="flex flex-col gap-1 text-center w-[185px] mb-4">
            <img src={poster + movie.poster_path} alt={movie.title} />
            <div>{movie.title}</div>
            <span className="text-gray-600 text-xs">{movie.release_date.split("-")[0]}</span>
        </div>
    )
}