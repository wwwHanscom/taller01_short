"use strict";

const formatter = new Intl.NumberFormat('en-US');

const fetchSongData = async () => {
    const url = 'https://raw.githubusercontent.com/DATA-DAWM/Datos/refs/heads/main/Youtube/only_songs.json';
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Error en la solicitud: ${response.status} ${response.statusText}`);
    }

    const songs = await response.json();
    return Array.isArray(songs) ? songs.slice(0, 12) : [];
};

const renderSongs = (songs) => {
    const songsGrid = document.querySelector('.songs-grid');

    if (!songsGrid) {
        throw new Error('No se encontró el elemento con la clase .songs-grid');
    }

    songsGrid.innerHTML = songs.map((song) => {
        const viewCount = formatter.format(Number(song.view_count ?? 0));
        const duration = song.duration_string ?? '';
        const title = song.title ?? '';
        const thumbnail = song.thumbnail ?? '';
        const channel = song.channel ?? '';
        const channelUrl = song.channel_url ?? '#';

        return `
            <article class="song-card">
                <div class="cover">
                    <img src="${thumbnail}"
                        alt="Portada: ${title}">
                    <span class="badge">${duration}</span>
                </div>
                <div class="content">
                    <h2 class="title">${title}</h2>
                    <div class="meta">${viewCount} vistas</div>
                    <div class="footer">
                        <span class="channel">Canal: <a href="${channelUrl}"
                                target="_blank" rel="noopener noreferrer">${channel}</a></span>
                    </div>
                </div>
            </article>`;
    }).join('');
};

(() => {
    document.addEventListener('DOMContentLoaded', async () => {
        try {
            const songs = await fetchSongData();
            renderSongs(songs);
        } catch (error) {
            alert(`Error: ${error.message}`);
        }
    });
})();
