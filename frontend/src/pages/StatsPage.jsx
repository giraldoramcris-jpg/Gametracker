import React from 'react';
import { BookOpen, Play, Clock, Star } from 'lucide-react';

const StatsPage = ({ totalGames, completedGames, totalHours, averageRating, games }) => {
  const genreStats = {};
  games.forEach(game => {
    if (!genreStats[game.genre]) {
      genreStats[game.genre] = { count: 0, hours: 0 };
    }
    genreStats[game.genre].count += 1;
    genreStats[game.genre].hours += game.hoursPlayed;
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Estadísticas Personales</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl">
          <div className="flex items-center">
            <BookOpen className="w-8 h-8 mr-3" />
            <div>
              <p className="text-blue-100">Total de Juegos</p>
              <p className="text-3xl font-bold">{totalGames}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl">
          <div className="flex items-center">
            <Play className="w-8 h-8 mr-3" />
            <div>
              <p className="text-green-100">Completados</p>
              <p className="text-3xl font-bold">{completedGames}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl">
          <div className="flex items-center">
            <Clock className="w-8 h-8 mr-3" />
            <div>
              <p className="text-purple-100">Horas Totales</p>
              <p className="text-3xl font-bold">{totalHours}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-6 rounded-xl">
          <div className="flex items-center">
            <Star className="w-8 h-8 mr-3" />
            <div>
              <p className="text-yellow-100">Promedio</p>
              <p className="text-3xl font-bold">{averageRating}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4">Resumen por Género</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.keys(genreStats).map(genre => (
            <div key={genre} className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">{genre}</h3>
              <p className="text-2xl font-bold text-blue-600 mb-1">{genreStats[genre].count}</p>
              <p className="text-sm text-gray-600">{genreStats[genre].hours} horas totales</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsPage;
