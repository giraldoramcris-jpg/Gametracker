import React from 'react';
import { Star, Play, Clock, Edit, Trash2 } from 'lucide-react';

const GameCard = ({ game, onEdit, onDelete, onReview }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <img 
        src={game.coverImage || `https://placehold.co/300x400/6366f1/ffffff?text=${encodeURIComponent(game.title.substring(0, 10))}`}
        alt={game.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 text-gray-800 line-clamp-2" title={game.title}>{game.title}</h3>


        <p className="text-sm text-gray-600 mb-1">Género: {game.genre}</p>
        <p className="text-sm text-gray-600 mb-2">Plataforma: {game.platform}</p>
        
        <div className="flex items-center justify-between mb-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-5 h-5 ${star <= game.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            game.status === 'completed' ? 'bg-green-100 text-green-800' :
            game.status === 'playing' ? 'bg-blue-100 text-blue-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {game.status === 'completed' ? 'Completado' : game.status === 'playing' ? 'Jugando' : 'Pendiente'}
          </span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600 mb-3">
          <Clock className="w-4 h-4 mr-1" />
          <span>{game.hoursPlayed} horas</span>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={onReview}
            className="flex-1 bg-blue-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-600 transition-colors"
          >
            Ver Reseñas
          </button>
          <button
            onClick={onEdit}
            className="px-3 py-2 bg-gray-500 text-white rounded-lg text-sm hover:bg-gray-600 transition-colors"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(game._id)}
            className="px-3 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
