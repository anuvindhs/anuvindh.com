# GitHub Portfolio Site

A modern, responsive portfolio website that showcases your GitHub projects and skills.

## Features

- **Responsive Design**: Looks great on all devices (desktop, tablet, mobile)
- **Dark/Light Theme**: Toggle between dark and light themes with persistent storage
- **GitHub Integration**: Automatically fetches and displays your repositories using the GitHub API
- **Project Filtering**: Filter projects by programming language
- **Smooth Animations**: Elegant scroll animations and transitions
- **Modern UI**: Clean, professional design with gradient accents
- **Contact Form**: Integrated contact form (requires backend implementation)

## Getting Started

### 1. Open the Portfolio

Simply open `index.html` in your web browser:
- Double-click the `index.html` file, or
- Right-click and select "Open with" your preferred browser

### 2. Configure Your GitHub Username

1. Scroll to the "Featured Projects" section
2. Enter your GitHub username in the input field
3. Click "Load Repositories"

Your repositories will be automatically fetched and displayed with:
- Repository name and description
- Star and fork counts
- Programming languages and topics
- Links to GitHub and live demos (if available)

## Customization

### Personal Information

Edit `index.html` to customize:

- **Hero Section** (lines 44-87): Update your name, title, and description
- **Social Links** (lines 64-86): Replace placeholder links with your actual profiles
- **About Section** (lines 92-125): Write your own bio
- **Skills Section** (lines 183-228): Add or modify your skills
- **Contact Section** (lines 233-286): Update contact information and email

### Theme Colors

Edit `styles.css` to customize colors:

- Find the `:root` section (lines 1-15) for light theme colors
- Find the `[data-theme="dark"]` section (lines 17-28) for dark theme colors
- Modify `--accent-primary` and `--accent-secondary` for brand colors

### Skills and Technologies

Update the skills in `index.html` (lines 186-227):

```html
<span class="skill-tag">Your Skill</span>
```

## File Structure

```
├── index.html      # Main HTML structure
├── styles.css      # Styles and theme configuration
├── script.js       # JavaScript functionality and GitHub API integration
└── README.md       # This file
```

## Features Breakdown

### Dark/Light Theme
- Automatically detects system preference
- Manual toggle available in navigation
- Preference saved to localStorage

### GitHub API Integration
- Fetches user statistics (repos, followers, following)
- Displays top 12 non-fork repositories sorted by stars
- Shows repository metadata (stars, forks, languages)
- Links to both GitHub repo and live demos

### Responsive Navigation
- Desktop: Horizontal navigation with hover effects
- Mobile: Hamburger menu with smooth transitions

### Contact Form
- Form validation included
- Currently shows demo alert (requires backend for actual sending)
- To implement: Connect to a form service like Formspree, EmailJS, or your own backend

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

### GitHub Pages

1. Push this repository to GitHub
2. Go to repository Settings > Pages
3. Select branch and root directory
4. Your site will be available at `https://yourusername.github.io/repository-name`

### Netlify

1. Drag and drop the folder to [Netlify Drop](https://app.netlify.com/drop)
2. Or connect your GitHub repository for automatic deployments

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts

## Performance

- Lightweight: No heavy frameworks required
- Fast loading: Minimal dependencies
- Optimized: Efficient CSS and JavaScript
- Accessible: Semantic HTML and ARIA labels

## Contributing

Feel free to fork this project and customize it for your own use!

## License

This project is open source and available for personal and commercial use.

## Credits

Built with vanilla HTML, CSS, and JavaScript. No frameworks required!