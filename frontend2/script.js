// ==========================================
// DATA STORAGE
// ==========================================

const jokes = [
    "Why don't scientists trust atoms? Because they make up everything!",
    "What do you call a bear with no teeth? A gummy bear!",
    "Why did the scarecrow win an award? He was outstanding in his field!",
    "What do you call a fake noodle? An impasta!",
    "Why don't eggs tell jokes? They'd crack each other up!",
    "What did the ocean say to the beach? Nothing, it just waved!",
    "Why did the bicycle fall over? It was two tired!",
    "What do you call a sleeping bull? A bulldozer!",
    "Why don't skeletons fight each other? They don't have the guts!",
    "What did one wall say to the other? I'll meet you at the corner!"
];

const quotes = [
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
    "It does not matter how slowly you go as long as you do not stop. - Confucius",
    "Everything you've ever wanted is on the other side of fear. - George Addair",
    "The best time to plant a tree was 20 years ago. The second best time is now. - Chinese Proverb",
    "Your limitation—it's only your imagination.",
    "Great things never come from comfort zones.",
    "Dream it. Wish it. Do it."
];

const quranAyats = [
    "Indeed, with hardship comes ease. - Quran 94:6",
    "And He is with you wherever you are. - Quran 57:4",
    "So remember Me; I will remember you. - Quran 2:152",
    "Verily, in the remembrance of Allah do hearts find rest. - Quran 13:28",
    "Allah does not burden a soul beyond that it can bear. - Quran 2:286",
    "And He found you lost and guided you. - Quran 93:7",
    "Indeed, Allah is with the patient. - Quran 2:153",
    "And whoever relies upon Allah - then He is sufficient for him. - Quran 65:3",
    "Do not lose hope, nor be sad. - Quran 3:139",
    "Allah is the best of planners. - Quran 8:30"
];

// ==========================================
// STATE MANAGEMENT
// ==========================================

let currentBookIndex = 0;
let currentCategory = '';
let currentContentIndex = 0;
let currentContent = [];
let likedItems = [];

// ==========================================
// BOOK SLIDER FUNCTIONALITY
// ==========================================

function changeBook(direction) {
    const books = document.querySelectorAll('.book');
    
    // Remove active class from current book
    books[currentBookIndex].classList.remove('active');
    
    // Calculate new index
    currentBookIndex += direction;
    
    // Wrap around
    if (currentBookIndex >= books.length) {
        currentBookIndex = 0;
    } else if (currentBookIndex < 0) {
        currentBookIndex = books.length - 1;
    }
    
    // Add active class to new book
    books[currentBookIndex].classList.add('active');
}

// ==========================================
// CATEGORY SELECTION
// ==========================================

function selectCategory(category) {
    currentCategory = category;
    currentContentIndex = 0;
    
    // Set content based on category
    switch(category) {
        case 'jokes':
            currentContent = [...jokes];
            break;
        case 'quotes':
            currentContent = [...quotes];
            break;
        case 'quran':
            currentContent = [...quranAyats];
            break;
    }
    
    // Reset liked items for this session
    likedItems = new Array(currentContent.length).fill(false);
    
    // Hide hero section, show content display
    document.querySelector('.hero-section').style.display = 'none';
    document.getElementById('whySection').style.display = 'none';
    document.getElementById('contentDisplay').style.display = 'block';
    
    // Update UI
    updateContentDisplay();
}

// ==========================================
// CONTENT DISPLAY
// ==========================================

function updateContentDisplay() {
    const contentCard = document.getElementById('contentCard');
    const contentText = document.getElementById('contentText');
    const contentTitle = document.getElementById('contentTitle');
    const contentLabel = document.getElementById('contentLabel');
    const contentCounter = document.getElementById('contentCounter');
    const likeBtn = document.getElementById('likeBtn');
    
    // Update title and colors based on category
    let titleText = '';
    let cardClass = '';
    let labelText = '';
    let icon = '';
    
    switch(currentCategory) {
        case 'jokes':
            titleText = 'Jokes 😂';
            cardClass = 'jokes-cover';
            labelText = 'Joke';
            icon = '😊';
            break;
        case 'quotes':
            titleText = 'Quotes 💭';
            cardClass = 'quotes-cover';
            labelText = 'Quote';
            icon = '✨';
            break;
        case 'quran':
            titleText = 'Quran 📖';
            cardClass = 'quran-cover';
            labelText = 'Ayat';
            icon = '📖';
            break;
    }
    
    contentTitle.textContent = titleText;
    contentText.textContent = currentContent[currentContentIndex];
    contentLabel.textContent = labelText;
    contentCounter.textContent = `${currentContentIndex + 1} / ${currentContent.length}`;
    
    // Update card styling
    contentCard.className = 'content-card';
    contentCard.classList.add(cardClass);
    
    // Update sparkle icon
    document.querySelector('.sparkle-icon').textContent = icon;
    
    // Update label icon
    contentLabel.innerHTML = `${icon} ${labelText}`;
    
    // Update like button state
    if (likedItems[currentContentIndex]) {
        likeBtn.classList.add('liked');
    } else {
        likeBtn.classList.remove('liked');
    }
}

// ==========================================
// CONTENT ACTIONS
// ==========================================

function skipContent() {
    currentContentIndex++;
    
    // Wrap around to beginning
    if (currentContentIndex >= currentContent.length) {
        currentContentIndex = 0;
    }
    
    updateContentDisplay();
}

function toggleLike() {
    const likeBtn = document.getElementById('likeBtn');
    likedItems[currentContentIndex] = !likedItems[currentContentIndex];
    
    if (likedItems[currentContentIndex]) {
        likeBtn.classList.add('liked');
    } else {
        likeBtn.classList.remove('liked');
    }
}

function shareContent() {
    const text = currentContent[currentContentIndex];
    const encodedText = encodeURIComponent(`Check this out from Noktivation: ${text}`);
    const whatsappUrl = `https://wa.me/?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
}

function goBack() {
    // Show hero section, hide content display
    document.querySelector('.hero-section').style.display = 'block';
    document.getElementById('whySection').style.display = 'block';
    document.getElementById('contentDisplay').style.display = 'none';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize first book as active
    const books = document.querySelectorAll('.book');
    if (books.length > 0) {
        books[0].classList.add('active');
    }
    
    // Auto-rotate books every 4 seconds
    setInterval(() => {
        changeBook(1);
    }, 4000);
});