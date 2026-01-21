// Application state
const appState = {
    currentPage: 'home',
    username: 'Guest User',
    notifications: 3
};

// Get all navigation links and pages
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

// Navigation function
function navigateTo(pageName) {
    // Update state
    appState.currentPage = pageName;

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const selectedPage = document.getElementById(pageName);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Update active nav link
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        }
    });

    // Update URL hash without reload
    window.history.pushState({ page: pageName }, '', `#${pageName}`);
}

// Add click listeners to nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navigateTo(link.dataset.page);
    });
});

// Handle browser back/forward
window.addEventListener('popstate', (event) => {
    if (event.state && event.state.page) {
        navigateTo(event.state.page);
    }
});

// Contact form submission
const sendMessageBtn = document.getElementById('sendMessageBtn');
const successMessage = document.getElementById('successMessage');
const contactName = document.getElementById('contactName');
const contactEmail = document.getElementById('contactEmail');
const contactMessage = document.getElementById('contactMessage');

sendMessageBtn.addEventListener('click', () => {
    if (contactName.value && contactEmail.value && contactMessage.value) {
        successMessage.classList.add('show');

        setTimeout(() => {
            contactName.value = '';
            contactEmail.value = '';
            contactMessage.value = '';
            successMessage.classList.remove('show');
        }, 3000);
    }
});

// Update username across pages (state persistence)
const usernameElements = document.querySelectorAll('#username, #contactUsername');
usernameElements.forEach(el => {
    el.textContent = appState.username;
});

// Update notification count (state persistence)
const notificationElements = document.querySelectorAll('#notificationCount, #contactNotifications');
notificationElements.forEach(el => {
    el.textContent = appState.notifications;
});

// Initialize first page from URL hash
const initialPage = window.location.hash.substring(1) || 'home';
if (initialPage !== 'home') {
    navigateTo(initialPage);
}
