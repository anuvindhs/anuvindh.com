// GitHub API Configuration
const GITHUB_API_URL = 'https://api.github.com';
let currentUsername = '';

// Theme Management
const themeToggle = document.getElementById('themeToggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Initialize theme
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (prefersDarkScheme.matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
}

// Toggle theme
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

themeToggle?.addEventListener('click', toggleTheme);

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.querySelector('.nav-links');

mobileMenuToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks?.classList.remove('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
            const targetPosition = target.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar?.style.setProperty('box-shadow', 'var(--shadow-md)');
    } else {
        navbar?.style.setProperty('box-shadow', 'var(--shadow-sm)');
    }

    lastScroll = currentScroll;
});

// GitHub API Functions
async function fetchGitHubUser(username) {
    try {
        const response = await fetch(`${GITHUB_API_URL}/users/${username}`);
        if (!response.ok) throw new Error('User not found');
        return await response.json();
    } catch (error) {
        console.error('Error fetching user:', error);
        throw error;
    }
}

async function fetchGitHubRepos(username) {
    try {
        const response = await fetch(`${GITHUB_API_URL}/users/${username}/repos?sort=updated&per_page=100`);
        if (!response.ok) throw new Error('Failed to fetch repositories');
        return await response.json();
    } catch (error) {
        console.error('Error fetching repos:', error);
        throw error;
    }
}

// Update user stats
function updateUserStats(userData) {
    const repoCount = document.getElementById('repoCount');
    const followerCount = document.getElementById('followerCount');
    const followingCount = document.getElementById('followingCount');

    if (repoCount) animateCounter(repoCount, userData.public_repos);
    if (followerCount) animateCounter(followerCount, userData.followers);
    if (followingCount) animateCounter(followingCount, userData.following);
}

// Animate counter
function animateCounter(element, target) {
    const duration = 1000;
    const steps = 30;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, duration / steps);
}

// Create project card
function createProjectCard(repo) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.setAttribute('data-languages', (repo.language || 'other').toLowerCase());

    // Determine tech tags from language and topics
    const techTags = [];
    if (repo.language) techTags.push(repo.language);
    if (repo.topics && repo.topics.length > 0) {
        techTags.push(...repo.topics.slice(0, 3));
    }

    card.innerHTML = `
        <div class="project-header">
            <div class="project-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                </svg>
            </div>
            <div class="project-links">
                ${repo.homepage ? `
                    <a href="${repo.homepage}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="View live demo">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                            <polyline points="15 3 21 3 21 9"></polyline>
                            <line x1="10" y1="14" x2="21" y2="3"></line>
                        </svg>
                    </a>
                ` : ''}
                <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="View on GitHub">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                </a>
            </div>
        </div>
        <h3 class="project-title">${repo.name}</h3>
        <p class="project-description">${repo.description || 'No description available'}</p>
        ${techTags.length > 0 ? `
            <div class="project-tech">
                ${techTags.map(tag => `<span class="tech-tag">${tag}</span>`).join('')}
            </div>
        ` : ''}
        <div class="project-stats">
            <div class="project-stat">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <span>${repo.stargazers_count}</span>
            </div>
            <div class="project-stat">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"></path>
                </svg>
                <span>${repo.forks_count}</span>
            </div>
        </div>
    `;

    return card;
}

// Display projects
function displayProjects(repos) {
    const projectsGrid = document.getElementById('projectsGrid');
    if (!projectsGrid) return;

    projectsGrid.innerHTML = '';

    // Filter out forks and sort by stars
    const filteredRepos = repos
        .filter(repo => !repo.fork)
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 12); // Show top 12 repos

    if (filteredRepos.length === 0) {
        projectsGrid.innerHTML = '<div class="loading"><p>No repositories found</p></div>';
        return;
    }

    filteredRepos.forEach(repo => {
        const card = createProjectCard(repo);
        projectsGrid.appendChild(card);
    });
}

// Project filtering
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');
        const projectCards = document.querySelectorAll('.project-card');

        projectCards.forEach(card => {
            if (filter === 'all') {
                card.style.display = 'flex';
            } else {
                const languages = card.getAttribute('data-languages');
                if (languages && languages.includes(filter.toLowerCase())) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    });
});

// Load repositories
async function loadRepositories(username) {
    const projectsGrid = document.getElementById('projectsGrid');
    if (!projectsGrid) return;

    projectsGrid.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading projects from GitHub...</p>
        </div>
    `;

    try {
        const [userData, repos] = await Promise.all([
            fetchGitHubUser(username),
            fetchGitHubRepos(username)
        ]);

        updateUserStats(userData);
        displayProjects(repos);

        // Hide config section
        const githubConfig = document.querySelector('.github-config');
        if (githubConfig) githubConfig.style.display = 'none';

        // Save username to localStorage
        localStorage.setItem('githubUsername', username);
        currentUsername = username;

    } catch (error) {
        projectsGrid.innerHTML = `
            <div class="loading">
                <p style="color: var(--accent-primary);">Error loading repositories. Please check the username and try again.</p>
            </div>
        `;
    }
}

// Load repos button
const loadReposBtn = document.getElementById('loadRepos');
const githubUsernameInput = document.getElementById('githubUsername');

loadReposBtn?.addEventListener('click', () => {
    const username = githubUsernameInput?.value.trim();
    if (username) {
        loadRepositories(username);
    }
});

// Allow Enter key in username input
githubUsernameInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const username = githubUsernameInput.value.trim();
        if (username) {
            loadRepositories(username);
        }
    }
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name')?.value;
    const email = document.getElementById('email')?.value;
    const message = document.getElementById('message')?.value;

    // In a real application, you would send this data to a server
    console.log('Form submitted:', { name, email, message });

    // Show success message
    alert('Thank you for your message! This is a demo form. In a production environment, this would be sent to a server.');

    // Reset form
    contactForm.reset();
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Add animation styles and observe elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.project-card, .skill-category, .stat-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Initialize
initTheme();

// Check if there's a saved username and load it
window.addEventListener('DOMContentLoaded', () => {
    const savedUsername = localStorage.getItem('githubUsername');
    if (savedUsername) {
        githubUsernameInput.value = savedUsername;
        loadRepositories(savedUsername);
    }
});

// Add dynamic year to footer
const footerYear = document.querySelector('.footer p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.textContent = footerYear.textContent.replace('2025', currentYear.toString());
}
