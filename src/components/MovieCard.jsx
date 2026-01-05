const MovieCard = ({ poster, title, year, rating }) => {
  return (
    <div className="w-64 bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
      <img
        src={poster}
        alt={title}
        className="w-full h-80 object-cover"
      />

      <div className="p-4">
        <h2 className="text-lg font-semibold truncate">{title}</h2>
        <p className="text-sm text-gray-600">Release Year: {year}</p>
        <p className="mt-2 text-yellow-600 font-medium">
          ⭐ {rating} / 10
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
