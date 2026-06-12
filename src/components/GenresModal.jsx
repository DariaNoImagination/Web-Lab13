
import React from 'react';
import './GenresModal.css';


const categories = [
  { id: 1, title: 'Поп', slug: 'pop' },
  { id: 2, title: 'Рок', slug: 'rock' },
  { id: 3, title: 'R&B', slug: 'r&b' }
];

function GenresModal({ onClose, onSelectGenre, }) {

  const handleGenreClick = (genre) => {
    if (onSelectGenre) {
      onSelectGenre(genre.title);
    }
    onClose();
  };


  return (
    <div className="genres-modal-overlay" onClick={onClose}>
      <div className="genres-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="genres-modal-close" onClick={onClose}>&times;</button>

        <h1>Жанры</h1>

        <ul className="categories-list">
          {categories.map((category) => (
            <li key={category.id}>
              <h2>
                <div
                  className="category"
                  onClick={() => handleGenreClick(category)}
                >
                  {category.title}
                </div>
              </h2>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default GenresModal;