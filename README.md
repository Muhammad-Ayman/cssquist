# CSS Quest 🎮

**Master CSS Through Play** - An interactive, gamified learning experience for CSS concepts including Flexbox, CSS Grid, Positioning, and Transforms.

![CSS Quest Banner](./screenshots/banner.png)

## 🎯 Overview

CSS Quest is a browser-based educational game that teaches CSS through hands-on challenges. Write CSS code to solve puzzles and watch your solutions come to life in real-time. Perfect for beginners learning CSS fundamentals or developers looking to reinforce their skills.

![Game Interface](./screenshots/game-interface.png)

## ✨ Features

- **Interactive Learning**: Write CSS code and see results instantly
- **Multiple Categories**: Learn Flexbox, CSS Grid, Positioning, and Transforms
- **Progressive Difficulty**: Start with basics and advance to complex layouts
- **Real-time Validation**: Get instant feedback on your solutions
- **Hint System**: Get helpful hints when you're stuck (limited per level)
- **Progress Tracking**: Your progress is saved locally
- **Level Selector**: Jump between levels and categories
- **Beautiful UI**: Modern dark theme with smooth animations

![Features Overview](./screenshots/features.png)

## 🚀 Getting Started

### Prerequisites

No build tools or dependencies required! Just a modern web browser.

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start playing!

```bash
# Clone the repository
git clone <repository-url>
cd cssquist

# Open in browser
# Simply open index.html in your preferred browser
```

## 🎮 How to Play

![How to Play](./screenshots/how-to-play.png)

1. **Read the Challenge**: Each level presents a specific CSS task
2. **Write CSS**: Type your CSS code in the editor (only allowed properties are accepted)
3. **See Results**: Your code is applied in real-time to the preview
4. **Match the Goal**: Make your result match the target preview
5. **Complete the Level**: When your solution matches, you'll see a success message
6. **Progress**: Move to the next level or explore other categories

![Gameplay Example](./screenshots/gameplay-example.png)

### Controls

- **Type CSS**: Write your CSS properties in the editor
- **Tab Key**: Inserts 2 spaces for indentation
- **Ctrl/Cmd + Enter**: Manually validate your solution
- **Escape**: Close modals
- **Hint Button**: Get a hint (limited uses per level)
- **Reset Button**: Clear your code and start over

## 📚 Learning Path

### Flexbox (6 levels)
![Flexbox Level](./screenshots/flexbox-level.png)
- Center elements
- Align items
- Control direction
- Handle wrapping

### CSS Grid (6 levels)
![Grid Level](./screenshots/grid-level.png)
- Create grid layouts
- Define columns and rows
- Span elements
- Responsive grids

### Positioning (2 levels)
![Positioning Level](./screenshots/positioning-level.png)
- Relative positioning
- Absolute positioning

### Transforms (2 levels)
![Transform Level](./screenshots/transform-level.png)
- Rotate elements
- Scale elements

## 🏗️ Project Structure

```
cssquist/
├── index.html      # Main HTML structure
├── game.js         # Game logic, levels, validation
├── style.css       # Styling and theme
├── screenshots/    # Screenshots and images
│   ├── banner.png
│   ├── game-interface.png
│   ├── features.png
│   ├── how-to-play.png
│   ├── gameplay-example.png
│   ├── flexbox-level.png
│   ├── grid-level.png
│   ├── positioning-level.png
│   ├── transform-level.png
│   └── success-modal.png
└── README.md       # This file
```

## 🎨 Technologies Used

- **HTML5**: Structure and semantic markup
- **CSS3**: Styling with CSS variables, Grid, Flexbox
- **Vanilla JavaScript**: Game logic, validation, DOM manipulation
- **LocalStorage**: Progress persistence

## 🔧 How It Works

### Level System
Each level is defined as an object containing:
- HTML structure for the challenge
- Target CSS solution
- Allowed CSS properties
- Validation function
- Hints

### CSS Injection
User CSS is sanitized and injected into a scoped `<style>` element, ensuring:
- Only allowed properties are accepted
- CSS is isolated to prevent conflicts
- Real-time preview updates

### Validation
Solutions are validated by comparing computed styles and element positions between the player's result and the target solution.

## 📝 Adding New Levels

To add a new level, add an object to the `LEVELS` array in `game.js`:

```javascript
{
    id: 'unique-id',
    category: 'flexbox', // or 'grid', 'positioning', 'transforms'
    title: 'Level Title',
    description: 'Challenge description',
    html: `<div class="container">...</div>`,
    targetCSS: `display: flex; justify-content: center;`,
    allowedProperties: ['display', 'justify-content'],
    hints: ['Hint 1', 'Hint 2'],
    containerSelector: '.container',
    validate: function(playerFrame, targetFrame) {
        // Validation logic
        return true; // or false
    }
}
```

## 🎯 Tips for Success

1. **Read Carefully**: Pay attention to which properties are allowed
2. **Use Hints Wisely**: Hints are limited, use them when truly stuck
3. **Experiment**: Try different values to understand how properties work
4. **Compare**: Look at both the goal and your result side-by-side
5. **Practice**: Replay levels to reinforce concepts

## 🌟 Features in Detail

### Progress Tracking
- Completed levels are saved to localStorage
- Progress persists across browser sessions
- Reset option available in the header

### Hint System
- Each level has 1-2 hints available
- Hints are consumed when used
- Hint count resets when you complete a level

### Level Navigation
- Previous/Next buttons for sequential navigation
- Level selector modal for jumping to any unlocked level
- Category filtering in level selector

![Level Selector](./screenshots/level-selector.png)
![Success Modal](./screenshots/success-modal.png)

## 🐛 Known Limitations

- CSS validation is based on computed styles, some edge cases may vary
- Mobile experience is optimized but desktop recommended for best experience
- Progress is stored locally (clears if browser data is cleared)

## 📸 Screenshots

To add screenshots to this README:

1. Create a `screenshots/` directory in the project root
2. Take screenshots of:
   - The main game interface
   - Different level types (Flexbox, Grid, etc.)
   - Success modal
   - Level selector
   - Hint system in action
3. Name them according to the references in this README
4. Recommended format: PNG, 1920x1080 or similar aspect ratio

## 🤝 Contributing

Contributions are welcome! Areas for improvement:
- Additional levels and categories
- More CSS properties and concepts
- Enhanced validation logic
- Accessibility improvements
- Performance optimizations
- Screenshots and documentation

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- Inspired by games like Flexbox Froggy and Grid Garden
- Built with modern web technologies
- Designed for an optimal learning experience

---

**Happy Coding!** 🎉

