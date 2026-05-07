// const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyNzI2MmFlZDcwZjM0ZjYzZjc0Yjc1NTFlNDc2YTllMyIsIm5iZiI6MTc3ODA2MjEwNC40NzYsInN1YiI6IjY5ZmIxMzE4MTViM2Q5ZThmOTViNjdiZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.7EJAnKFdDe7Z_WOVfPA7qwyZEPaiqAz7yH7hZNI2orE'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));


// const url = 'https://api.themoviedb.org/3/trending/movie/day?language=en-US';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyNzI2MmFlZDcwZjM0ZjYzZjc0Yjc1NTFlNDc2YTllMyIsIm5iZiI6MTc3ODA2MjEwNC40NzYsInN1YiI6IjY5ZmIxMzE4MTViM2Q5ZThmOTViNjdiZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.7EJAnKFdDe7Z_WOVfPA7qwyZEPaiqAz7yH7hZNI2orE'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));


export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }

}

export const fetchMovies = async ({ query }: { query: string }) => {
    const endpoint = query
        ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`

    const response = await fetch(endpoint, {
        method: 'GET',
        headers: TMDB_CONFIG.headers,
    })

    if (!response.ok) {
        // @ts-ignore
        throw new Error(`Failed to fetch movies: ${response.statusText}`);
    }

    const data = await response.json();

    return data.results;
}










export const fetchTrendingMovies = async () => {
    const endpoint = `${TMDB_CONFIG.BASE_URL}/trending/movie/day?language=en-US`

    const response = await fetch(endpoint, {
        method: 'GET',
        headers: TMDB_CONFIG.headers,
    })

    if (!response.ok) {
        // @ts-ignore
        throw new Error(`Failed to fetch trending movies: ${response.statusText}`);
    }

    const data = await response.json();

    return data.results.slice(0, 5);
}


export const fetchMovieDetails = async (movieId: string): Promise<MovieDetails> => {
    try {
        const response = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`, {
            method: 'GET',
            headers: TMDB_CONFIG.headers,
        })

        if (!response.ok) {
            // @ts-ignore
            throw new Error(`Failed to fetch movie details: ${response.statusText}`);
        }

        const data=await response.json()

        return data;
    } catch (error) {
        console.log(error)
        throw error
    }
}