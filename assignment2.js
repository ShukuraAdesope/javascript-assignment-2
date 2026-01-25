// Lightbox click
document.querySelectorAll('.thumbnail').forEach(img => {
  img.addEventListener('click', function () {
    document.getElementById('lightboxImage').src = this.src;
    document.getElementById('lightbox').style.display = 'flex';

    const audio = document.getElementById('backgroundAudio');
    audio.currentTime = 0;
    audio.play();
  });
});

// Close lightbox
document.getElementById('close').addEventListener('click', () => {
  document.getElementById('lightbox').style.display = 'none';
  document.getElementById('backgroundAudio').pause();
});

// Favorites logic
let favorites = [];

document.getElementById('favoriteButton').addEventListener('click', () => {
  const imgSrc = document.getElementById('lightboxImage').src;

  if (favorites.includes(imgSrc)) {
    alert("Already in favorites");
    return;
  }

  if (favorites.length >= 5) {
    alert("Maximum of 5 favorites allowed");
    return;
  }

  favorites.push(imgSrc);
  updateFavorites();
});

document.getElementById('backToGalleryButton').addEventListener('click', () => {
  document.getElementById('lightbox').style.display = 'none';
  document.getElementById('backgroundAudio').pause();
});

function updateFavorites() {
  const list = document.getElementById('favoriteList');
  list.innerHTML = "";

  favorites.forEach((src, index) => {
    const div = document.createElement('div');
    div.className = "favorite-item";
    div.innerHTML = `
      <img src="${src}" width="80"><br>
      <button onclick="removeFavorite(${index})">Remove</button>
    `;
    list.appendChild(div);
  });
}

function removeFavorite(index) {
  favorites.splice(index, 1);
  updateFavorites();
}
