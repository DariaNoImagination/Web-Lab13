import React from 'react';
import { getTagById } from '../data/tags';
import './ArtistModal.css';

function ArtistModal({ artist, onClose }) {
  if (!artist) return null;
  console.log('Artist in modal:', artist.title, 'Tags:', artist.tags);

  // Форматирование годов активности
  const getYearsDisplay = () => {
    if (artist.active_to) {
      return `${artist.active_from} - ${artist.active_to}`;
    }
    return `${artist.active_from} - настоящее время`;
  };

  // Вычисление длительности карьеры
  const getCareerLength = () => {
    if (artist.active_from) {
      const end = artist.active_to || 2026;
      return end - artist.active_from;
    }
    return null;
  };

  // Функция для получения тегов исполнителя
  const getArtistTags = () => {
    if (!artist.tags || artist.tags.length === 0) return null;

    return artist.tags.map(tagId => {
      const tagObj = getTagById(tagId);
      return tagObj ? tagObj.tag : null;
    }).filter(tag => tag !== null);
  };

  const artistTags = getArtistTags();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>

        <div className="artist-detail-container">
          <div className="artist-detail-card">
            <div className="artist-detail-header">
              {artist.photo ? (
                <img src={artist.photo} alt={artist.title} className="artist-detail-photo" />
              ) : (
                <div className="artist-detail-no-photo">🎤</div>
              )}
              <h1>{artist.title}</h1>
            </div>

            <div className="artist-detail-info">
              <p><strong>🎵 Жанр:</strong> {artist.genre || 'Не указан'}</p>
              <p><strong>📅 Годы активности:</strong> {getYearsDisplay()}</p>
              {getCareerLength() && (
                <p><strong>⏱️ Длительность карьеры:</strong> {getCareerLength()} лет</p>
              )}
              <p><strong>🏷️ Теги:</strong>
                {artistTags && artistTags.length > 0 ? (
                  artistTags.map((tagName, idx) => (
                    <span key={idx} className="tag">{tagName}</span>
                  ))
                ) : (
                  ' Нет тегов'
                )}
              </p>
              <p><strong>📖 Описание:</strong></p>
              <p className="artist-bio">{artist.content || 'Нет описания'}</p>
            </div>

            {/* Песни исполнителя */}
            <div className="artist-songs-section">
              <h2>🎵 Песни ({artist.songs?.length || 0})</h2>
              {artist.songs && artist.songs.length > 0 ? (
                <ul className="artist-songs-list">
                  {artist.songs.map(song => (
                    <li key={song.id}>
                      <strong>{song.title}</strong>
                      <span className="song-year">({song.year})</span>
                      <span className="song-album">Альбом: {song.album || '—'}</span>
                      <span className="song-genre">Жанр: {song.genre || '—'}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="no-items">У исполнителя пока нет песен</p>
              )}
            </div>

            {/* Альбомы исполнителя */}
            <div className="artist-albums-section">
              <h2>💿 Альбомы ({artist.albums?.length || 0})</h2>
              {artist.albums && artist.albums.length > 0 ? (
                <ul className="artist-albums-list">
                  {artist.albums.map(album => (
                    <li key={album.id}>
                      <strong>{album.title}</strong>
                      <span className="album-year">({album.year})</span>
                      <span className="album-genre">Жанр: {album.genre || '—'}</span>
                      <span className="album-songs">🎵 {album.songs_count || 0} песен</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="no-items">У исполнителя пока нет альбомов</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ArtistModal;