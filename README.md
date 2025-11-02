# RecruitAI - Vanilla JavaScript Version

A complete vanilla HTML, CSS, and JavaScript implementation of the RecruitAI dashboard, matching the Figma design exactly.

## Features

- **Pure HTML, CSS, JavaScript** - No frameworks or build tools required
- **Fully Responsive Design** - Mobile-first approach with breakpoints at 640px and 1024px
- **Exact Figma Design Match** - Colors, spacing, typography, and layout match perfectly
- **Interactive Chart** - Chart.js integration for recruitment analytics visualization
- **Gemini AI Chatbot** - Integrated Google Gemini AI for recruitment assistance
- **Mobile-Friendly** - Hamburger menu, card layouts, and touch-optimized

## File Structure

```
vanilla/
├── index.html          # Main HTML structure
├── styles/
│   └── main.css        # All CSS styles matching Figma design
├── js/
│   ├── constants.js    # App-wide constants (colors, config)
│   ├── helpers.js      # Utility functions
│   ├── data.js         # Mock data for dashboard
│   ├── chart.js        # Chart initialization and management
│   ├── chatbot.js      # Gemini chatbot functionality
│   └── main.js         # Main application initialization
└── README.md           # This file
```

## Getting Started

### Option 1: Direct File Opening

Simply open `index.html` in your web browser. No build step required!

### Option 2: Using a Local Server

For best results (especially for API calls), use a local server:

**Using Python:**
```bash
cd vanilla
python -m http.server 8000
```
Then open `http://localhost:8000`

**Using Node.js (http-server):**
```bash
npm install -g http-server
cd vanilla
http-server
```

**Using VS Code Live Server:**
1. Install "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Gemini AI Chatbot Setup

To enable the Gemini AI chatbot:

1. Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Open `index.html` in a text editor
3. Find the script tag near the end and add:
   ```html
   <script>
       window.API_KEY = 'your_api_key_here';
   </script>
   ```
4. Or set it in the browser console:
   ```javascript
   window.API_KEY = 'your_api_key_here';
   ```

**Note**: The chatbot will use mock responses if no API key is configured.

## Features Breakdown

### 1. Sidebar Navigation
- Hidden on mobile (< 1024px), accessible via hamburger menu
- Always visible on desktop
- Smooth slide-in animation
- Menu items with icons and labels

### 2. Statistics Cards
- 4 stat cards with icons, values, and percentage changes
- Responsive grid (1 column mobile, 2 columns tablet, 4 columns desktop)
- Exact gradient colors from Figma

### 3. Analytics Chart
- Interactive line chart with Chart.js
- Three data series: Applicants, Hired, Interviews
- Period selection buttons (6 Months / 1 Year)
- Custom tooltips and styling matching Figma
- Responsive with proper sizing

### 4. Recent Applicants Table
- Desktop table view
- Mobile card view
- Status badges with proper colors
- Action buttons for each applicant

### 5. Messages Section
- List of recent conversations
- Unread indicators
- Timestamps
- Scrollable on mobile

### 6. Activity Feed
- Timeline view with icons
- Connector lines between activities
- Responsive layout

### 7. Gemini AI Chatbot
- Floating chat button
- Expandable chat window
- Message history
- API integration with fallback to mock responses

## Design Details

All styling matches the Figma design exactly:

- **Colors**: Exact RGB/Hex values from Figma
- **Gradients**: Precise gradient definitions
- **Typography**: Inter font family with correct weights and sizes
- **Spacing**: Consistent padding and margins
- **Border Radius**: 8px, 12px, 9999px for different elements
- **Shadows**: Matching box shadows and effects

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Styling with CSS Variables and Flexbox/Grid
- **JavaScript (ES6+)** - Modern JavaScript features
- **Chart.js** - Chart library for analytics visualization
- **Google Gemini AI** - AI chatbot integration

## Code Quality

- **Documentation**: All JavaScript files have JSDoc comments
- **Organization**: Logical file structure with separation of concerns
- **Constants**: Centralized constants in `constants.js`
- **Helpers**: Reusable utility functions in `helpers.js`
- **Error Handling**: Proper error handling for API calls
- **Accessibility**: ARIA labels and keyboard navigation

## Performance

- Minimal dependencies (only Chart.js from CDN)
- No build process required
- Fast page load times
- Optimized CSS with efficient selectors
- Lazy loading where appropriate

## Customization

### Changing Colors

Edit `styles/main.css` and update CSS variables:
```css
:root {
    --color-primary-purple: #7C3AED;
    --color-primary-cyan: #06B6D4;
    /* ... */
}
```

### Updating Data

Edit `js/data.js` to update:
- Statistics cards
- Chart data
- Applicants list
- Messages
- Activity feed

### Styling Adjustments

All styles are in `styles/main.css`:
- Use CSS variables for colors
- Modify spacing variables for consistent layout
- Adjust breakpoints for responsive behavior

## License

MIT

