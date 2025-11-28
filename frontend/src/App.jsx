import React, { useState, useEffect } from 'react';
import { Star, Plus, Edit, Trash2, Play, Clock, BookOpen, BarChart3, Search, Filter, X } from 'lucide-react';
import { gameService, reviewService } from './services/api';
// Mantén tus imports existentes de componentes y páginas
import LibraryPage from './pages/LibraryPage';
import ReviewsPage from './pages/ReviewsPage';
import StatsPage from './pages/StatsPage';
import GameForm from './components/GameForm';
import ReviewForm from './components/ReviewForm';

const App = () => {
  const [games, setGames] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentView, setCurrentView] = useState('library');
  const [selectedGame, setSelectedGame] = useState(null);
  const [showGameForm, setShowGameForm] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [editingGame, setEditingGame] = useState(null);
  const [editingReview, setEditingReview] = useState(null);

  const totalGames = games.length;
  const completedGames = games.filter(game => game.status === 'completed').length;
  const totalHours = games.reduce((sum, game) => sum + game.hoursPlayed, 0);
  const averageRating = games.length > 0 ? (games.reduce((sum, game) => sum + game.rating, 0) / games.length).toFixed(1) : 0;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [gamesResponse, reviewsResponse] = await Promise.all([
          gameService.getAll(),
          reviewService.getAll()
        ]);
        setGames(gamesResponse.data);
        setReviews(reviewsResponse.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching ', err);
        setError('Error al cargar los datos. Por favor, verifica que el backend esté funcionando.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddGame = async (newGame) => {
    try {
      if (editingGame) {
        const response = await gameService.update(editingGame._id, newGame);
        setGames(games.map(game => game._id === editingGame._id ? response.data : game));
        setEditingGame(null);
      } else {
        const response = await gameService.create(newGame);
        setGames([...games, response.data]);
        if (newGame.review) {
          const reviewData = {
            gameId: response.data._id,
            rating: newGame.rating,
            content: newGame.review,
            date: new Date().toISOString().split('T')[0]
          };
          const reviewResponse = await reviewService.create(reviewData);
          setReviews([...reviews, reviewResponse.data]);
        }
      }
      setShowGameForm(false);
    } catch (error) {
      console.error('Error saving game:', error);
      alert('Error al guardar el juego');
    }
  };

  const handleEditGame = (game) => {
    setEditingGame(game);
    setShowGameForm(true);
  };

  const handleDeleteGame = async (id) => {
    try {
      await gameService.delete(id);
      setGames(games.filter(game => game._id !== id));
      setReviews(reviews.filter(review => review.gameId !== id));
    } catch (error) {
      console.error('Error deleting game:', error);
      alert('Error al eliminar el juego');
    }
  };

  const handleAddReview = async (newReview) => {
    try {
      if (editingReview) {
        const response = await reviewService.update(editingReview._id, newReview);
        setReviews(reviews.map(review => review._id === editingReview._id ? response.data : review));
        setEditingReview(null);
      } else {
        const response = await reviewService.create(newReview);
        setReviews([...reviews, response.data]);
      }
      setShowReviewForm(false);
    } catch (error) {
      console.error('Error saving review:', error);
      alert('Error al guardar la reseña');
    }
  };

  const handleEditReview = (review) => {
    setEditingReview(review);
    setShowReviewForm(true);
  };

  const handleDeleteReview = async (id) => {
    try {
      await reviewService.delete(id);
      setReviews(reviews.filter(review => review._id !== id));
    } catch (error) {
      console.error('Error deleting review:', error);
      alert('Error al eliminar la reseña');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando GameTracker...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-6 bg-red-50 rounded-lg">
          <h2 className="text-xl font-bold text-red-800 mb-2">Error</h2>
          <p className="text-red-600 mb-4">{error}</p>
          <p className="text-sm text-red-500">Asegúrate de que el backend esté corriendo en http://localhost:5000</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-500 w-8 h-8 rounded-lg"></div>
              <span className="text-xl font-bold text-gray-800">GameTracker</span>
            </div>
            
            <div className="flex space-x-1">
              <button
                onClick={() => setCurrentView('library')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'library' 
                    ? 'bg-blue-500 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Biblioteca
              </button>
              <button
                onClick={() => setCurrentView('reviews')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'reviews' 
                    ? 'bg-blue-500 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Reseñas
              </button>
              <button
                onClick={() => setCurrentView('stats')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'stats' 
                    ? 'bg-blue-500 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Estadísticas
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'library' && (
          <LibraryPage 
            games={games} 
            onAddGame={() => setShowGameForm(true)} 
            onEditGame={handleEditGame} 
            onDeleteGame={handleDeleteGame} 
            onReviewGame={(game) => {
              setSelectedGame(game);
              setCurrentView('reviews');
            }}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filterStatus={filterStatus}
            onFilterChange={setFilterStatus}
          />
        )}
        {currentView === 'reviews' && (
          <ReviewsPage 
            reviews={reviews} 
            games={games} 
            onAddReview={() => setShowReviewForm(true)} 
            onEditReview={handleEditReview} 
            onDeleteReview={handleDeleteReview} 
          />
        )}
        {currentView === 'stats' && (
          <StatsPage 
            totalGames={totalGames} 
            completedGames={completedGames} 
            totalHours={totalHours} 
            averageRating={averageRating} 
            games={games} 
          />
        )}
      </main>

      <GameForm 
        show={showGameForm} 
        onClose={() => {
          setShowGameForm(false);
          setEditingGame(null);
        }} 
        game={editingGame} 
        onSave={handleAddGame} 
        games={games} 
      />
      <ReviewForm 
        show={showReviewForm} 
        onClose={() => {
          setShowReviewForm(false);
          setEditingReview(null);
        }} 
        review={editingReview} 
        onSave={handleAddReview} 
        games={games} 
      />
    </div>
  );
};

export default App;
