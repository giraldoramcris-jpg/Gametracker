import React from 'react';
import { Plus } from 'lucide-react';

const ReviewsPage = ({ reviews, games, onAddReview, onEditReview, onDeleteReview }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Reseñas</h1>
        <button
          onClick={onAddReview}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nueva Reseña
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reviews.map(review => {
          const game = games.find(g => g._id === review.gameId);
          return (
            <div key={review._id} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-800">{game?.title}</h3>
                  <p className="text-sm text-gray-600">{new Date(review.date).toLocaleDateString()}</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => onEditReview(review)}
                    className="p-2 text-gray-500 hover:text-blue-500"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M15.502 1.94a.5.5 0 010 .707l-6.25 6.25a.5.5 0 01-.708 0L3.5 3.5a.5.5 0 01.708-.708l6.25 6.25a.5.5 0 010 .708l-6.25 6.25a.5.5 0 01-.708-.708l6.25-6.25a.5.5 0 01.708 0l6.25 6.25a.5.5 0 010 .708l-6.25 6.25a.5.5 0 01-.708-.708l6.25-6.25a.5.5 0 010-.708l-6.25-6.25a.5.5 0 01.708-.708l6.25-6.25a.5.5 0 01.708 0z"/>
                    </svg>
                  </button>
                  <button
                    onClick={() => onDeleteReview(review._id)}
                    className="p-2 text-gray-500 hover:text-red-500"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M5.5 5.5A.5.5 0 016 6v6a.5.5 0 01-1 0V6a.5.5 0 01.5-.5zm2.5 0A.5.5 0 018.5 6v6a.5.5 0 01-1 0V6a.5.5 0 01.5-.5zm2.5 0a.5.5 0 01.5.5v6a.5.5 0 01-1 0V6a.5.5 0 01.5-.5z"/>
                    </svg>
                  </button>
                </div>
              </div>
              <div className="flex mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill={star <= review.rating ? "currentColor" : "none"} viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2">
                    <path d="M8 1.5l1.768 3.577a.5.5 0 01.374.27l3.937.572a.5.5 0 01.278.85l-2.835 2.765a.5.5 0 01-.14.37l.672 3.912a.5.5 0 01-.755.45l-3.513-1.848a.5.5 0 01-.467 0L4.27 13.05a.5.5 0 01-.755-.45l.672-3.912a.5.5 0 01-.14-.37L1.212 5.57a.5.5 0 01.278-.85l3.937-.572a.5.5 0 01.374-.27L8 1.5z"/>
                  </svg>
                ))}
              </div>
              <p className="mt-4 text-gray-700 leading-relaxed">{review.content}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ReviewsPage;
