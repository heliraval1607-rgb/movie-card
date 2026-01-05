import MovieCard from "./components/MovieCard";

function App() {
  const movie = {
    poster: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SY679_.jpg",
    title: "Inception",
    year: 2010,
    rating: 8.8,
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <MovieCard
        poster={movie.poster}
        title={movie.title}
        year={movie.year}
        rating={movie.rating}
      />
    </div>
  );
}

export default App;
