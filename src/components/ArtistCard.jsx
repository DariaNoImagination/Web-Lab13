import React, { useState } from 'react';
import './ArtistCard.css';
import ArtistModal from './ArtistModal';

function ArtistCard({ artist, onToggleFavorite }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    console.log('Opening modal for:', artist.title);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    console.log('Closing modal');
    setIsModalOpen(false);
  };

  // Вычисление длительности карьеры
  const getCareerLength = () => {
    if (artist.active_from) {
      const end = artist.active_to || 2026;
      return end - artist.active_from;
    }
    return null;
  };

  // Форматирование годов активности
  const getYearsDisplay = () => {
    if (artist.active_to) {
      return `${artist.active_from} - ${artist.active_to}`;
    }
    return `${artist.active_from} - настоящее время`;
  };

  return (
    <>
      <li className="artist-item">
        {/* Фото исполнителя */}
        <div className="artist-photo-container">
          {artist.photo ? (
            <img
              className="artist-thumb"
              src={artist.photo}
              alt={artist.title}
            />
          ) : (
            <div className="no-photo">🎤</div>
          )}
        </div>

        {/* Информация об исполнителе */}
        <div className="artist-info">
          <div className="artist-top">
            <h2>{artist.title}</h2>
            <p><strong>Жанр:</strong> {artist.genre || 'Не указан'}</p>
            <p><strong>Годы активности:</strong> {getYearsDisplay()}</p>
            {getCareerLength() && (
              <p><strong>Длительность карьеры:</strong> {getCareerLength()} лет</p>
            )}
            <p>{artist.content ? artist.content.substring(0, 150) + '...' : 'Нет описания'}</p>
            <button
              className="detail-link"
              onClick={openModal}
            >
              Подробнее→
            </button>
          </div>

          <div className="artist-bottom">
            <button
              className={`favorite-btn ${artist.isFavorite ? 'active' : ''}`}
              onClick={() => onToggleFavorite(artist.id)}
            >
              {artist.isFavorite ? '❤️ В избранном' : '🤍 В избранное'}
            </button>
          </div>
        </div>
      </li>


      {isModalOpen && (
        <ArtistModal
          artist={artist}
          onClose={closeModal}
        />
      )}
    </>
  );
}

export default ArtistCard;