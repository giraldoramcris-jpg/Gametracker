import React from 'react';
import GameCard from '../components/GameCard';
import SearchFilter from '../components/SearchFilter';
import { Plus } from 'lucide-react';

const LibraryPage = ({ games, onAddGame, onEditGame, onDeleteGame, onReviewGame, searchTerm, onSearchChange, filterStatus, onFilterChange }) => {
  const filteredGames = games.filter(game => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         game.genre.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || game.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <h1 className="text-3xl font-bold text-gray-800">Mi Biblioteca de Juegos</h1>
        <button
          onClick={onAddGame}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          Agregar Juego
        </button>
      </div>

      <SearchFilter 
        searchTerm={searchTerm} 
        onSearchChange={onSearchChange} 
        filterStatus={filterStatus} 
        onFilterChange={onFilterChange} 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGames.map(game => (
          <GameCard 
            key={game._id} 
            game={game} 
            onEdit={() => onEditGame(game)} 
            onDelete={onDeleteGame} 
            onReview={() => onReviewGame(game)} 
          />
        ))}
      </div>
    </div>
  );
};

export default LibraryPage;
