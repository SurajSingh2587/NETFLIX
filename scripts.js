// script.js

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Modal functionality
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');

function openModal(card) {
    modal.style.display = 'block';
    const img = card.querySelector('img');
    const title = card.querySelector('h4');
    
    modalImg.src = img.src;
    modalTitle.textContent = title ? title.textContent : 'Movie Title';
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Smooth scrolling for movie rows with arrow keys
document.querySelectorAll('.movie-row').forEach(row => {
    let isDown = false;
    let startX;
    let scrollLeft;

    row.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - row.offsetLeft;
        scrollLeft = row.scrollLeft;
        row.style.cursor = 'grabbing';
    });

    row.addEventListener('mouseleave', () => {
        isDown = false;
        row.style.cursor = 'grab';
    });

    row.addEventListener('mouseup', () => {
        isDown = false;
        row.style.cursor = 'grab';
    });

    row.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - row.offsetLeft;
        const walk = (x - startX) * 2;
        row.scrollLeft = scrollLeft - walk;
    });
});

// Add hover effect for play button on cards
document.querySelectorAll('.movie-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        // Create play button overlay
        if (!this.querySelector('.play-overlay')) {
            const playOverlay = document.createElement('div');
            playOverlay.className = 'play-overlay';
            playOverlay.innerHTML = `
                <svg width="50" height="50" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            `;
            playOverlay.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(0,0,0,0.7);
                border-radius: 50%;
                width: 60px;
                height: 60px;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                transition: opacity 0.3s;
                pointer-events: none;
            `;
            this.appendChild(playOverlay);
            setTimeout(() => {
                playOverlay.style.opacity = '1';
            }, 10);
        }
    });

    card.addEventListener('mouseleave', function() {
        const overlay = this.querySelector('.play-overlay');
        if (overlay) {
            overlay.style.opacity = '0';
            setTimeout(() => {
                overlay.remove();
            }, 300);
        }
    });
});

// Lazy loading for images (simple implementation)
const images = document.querySelectorAll('img');
const imageOptions = {
    threshold: 0,
    rootMargin: "0px 0px 50px 0px"
};

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '0';
            img.onload = function() {
                img.style.transition = 'opacity 0.5s';
                img.style.opacity = '1';
            };
            observer.unobserve(img);
        }
    });
}, imageOptions);

images.forEach(img => {
    imageObserver.observe(img);
});

// Search functionality (demo)
document.querySelector('.search-icon').addEventListener('click', function() {
    const searchBar = document.createElement('input');
    searchBar.type = 'text';
    searchBar.placeholder = 'Search movies, shows...';
    searchBar.style.cssText = `
        position: absolute;
        right: 150px;
        top: 50%;
        transform: translateY(-50%);
        padding: 8px 15px;
        background: rgba(0,0,0,0.8);
        border: 1px solid #666;
        color: white;
        border-radius: 4px;
        width: 250px;
        outline: none;
    `;
    
    if (!document.querySelector('.nav-right input')) {
        document.querySelector('.nav-right').appendChild(searchBar);
        searchBar.focus();
        
        searchBar.addEventListener('blur', function() {
            setTimeout(() => {
                searchBar.remove();
            }, 200);
        });
        
        searchBar.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                console.log('Searching for:', searchBar.value);
                // Add search functionality here
                searchBar.remove();
            }
        });
    }
});

// Profile dropdown (demo)
document.querySelector('.profile').addEventListener('click', function() {
    const dropdown = document.createElement('div');
    dropdown.className = 'profile-dropdown';
    dropdown.innerHTML = `
        <div style="padding: 15px; background: #141414; border: 1px solid #333; position: absolute; right: 0; top: 100%; margin-top: 10px; border-radius: 4px; min-width: 200px;">
            <div style="padding: 10px; cursor: pointer; hover: background: #333;">Manage Profiles</div>
            <div style="padding: 10px; cursor: pointer;">Account</div>
            <div style="padding: 10px; cursor: pointer;">Help Center</div>
            <hr style="border-color: #333; margin: 10px 0;">
            <div style="padding: 10px; cursor: pointer;">Sign Out</div>
        </div>
    `;
    
    if (!document.querySelector('.profile-dropdown')) {
        this.style.position = 'relative';
        this.appendChild(dropdown);
        
        setTimeout(() => {
            document.addEventListener('click', function removeDropdown(e) {
                if (!e.target.closest('.profile')) {
                    dropdown.remove();
                    document.removeEventListener('click', removeDropdown);
                }
            });
        }, 100);
    }
});

// Initialize
console.log('Netflix Clone Loaded Successfully!');
