document.querySelectorAll('.thumbnail').forEach(img => {
    img.addEventListener('click', function() {
        const lightboxImage = document.getElementById('lightboxImage');
        lightboxImage.src = this.src; // Set the lightbox image source
        
        const lightbox = document.getElementById('lightbox');
        lightbox.style.display = 'flex'; // Show the lightbox
        
        const backgroundAudio = document.getElementById('backgroundAudio');
        
        // Reset audio to start and play
        backgroundAudio.currentTime = 0; // Reset audio to the beginning
        backgroundAudio.play().catch(error => {
            console.error("Audio playback failed:", error);
        }); // Attempt to play audio and log any errors
    });
});

// Close button functionality for the lightbox
document.getElementById('close').addEventListener('click', function() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'none'; // Hide lightbox
    
    const backgroundAudio = document.getElementById('backgroundAudio');
    backgroundAudio.pause(); // Stop audio
});

// Initialize favorites array
let favorites = [];

// Event listener for adding images to favorites
document.getElementById('favoriteButton').addEventListener('click', function() {
    const currentImage = document.getElementById('lightboxImage').src; // Get current image
    if (favorites.length < 5) {
        if (!favorites.includes(currentImage)) {
            favorites.push(currentImage); // Add to favorites
            updateFavorites(); // Update favorites display
        } else {
            alert("This image is already in your favorites!"); // Error message for duplicate
        }
    } else {
        alert('You can only add a maximum of 5 images to your favorites. Please remove an image to add a new one.'); // Updated professional message
    }
});

// Back to Gallery button functionality
document.getElementById('backToGalleryButton').addEventListener('click', function() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'none'; // Hide lightbox
    
    const backgroundAudio = document.getElementById('backgroundAudio');
    backgroundAudio.pause(); // Stop audio
});

// Function to update the favorites list display
function updateFavorites() {
    const favoriteList = document.getElementById('favoriteList');
    favoriteList.innerHTML = ''; // Clear current favorites
    favorites.forEach((favorite, index) => {
        const favoriteItem = document.createElement('div');
        favoriteItem.className = 'favorite-item';
        favoriteItem.innerHTML = `
            <img src="${favorite}" alt="Favorite Image" width="50">
            <button onclick="removeFavorite(${index})">Remove</button>
        `;
        favoriteList.appendChild(favoriteItem); // Add new favorite item
    });
}

// Function to remove a favorite image from the list
function removeFavorite(index) {
    favorites.splice(index, 1); // Remove favorite
    updateFavorites(); // Update favorite list display
}