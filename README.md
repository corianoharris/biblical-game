# Biblical Journey - Interactive Game

A biblical-themed interactive game featuring Hangman and Trivia modes, designed by a Senior Game Developer at EA Sports. Players progress through 5 levels, each corresponding to a key biblical historical event, with increasing difficulty and no-lose mechanics.

![Biblical Journey Game](https://img.shields.io/badge/React-18.2.0-blue) ![Anime.js](https://img.shields.io/badge/Anime.js-3.2.1-green) ![License](https://img.shields.io/badge/License-MIT-yellow)

## 🎮 Game Features

### Two Gameplay Modes
- **Hangman**: Discover biblical words and phrases with helpful hints
- **Trivia**: Test your biblical knowledge with multiple-choice questions

### 5 Progressive Levels
1. **Creation of the World** - "In the beginning, God created the heavens and the earth"
2. **The Exodus from Egypt** - "Moses leads the Israelites out of slavery in Egypt"
3. **David vs. Goliath** - "A young shepherd defeats a mighty giant with faith"
4. **The Crucifixion of Jesus** - "Jesus sacrifices himself for humanity's salvation"
5. **The Resurrection** - "Jesus rises from the dead, conquering death forever"

### Key Game Mechanics
- **No Losing**: Players never fail - the game provides help and encouragement
- **Progressive Difficulty**: Each level increases in challenge
- **Beautiful Animations**: Powered by anime.js for smooth transitions
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Replay Option**: Continue your spiritual journey or replay levels

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   cd biblical-journey-game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to play the game

### Building for Production

```bash
npm run build
```

This creates an optimized build in the `build` folder ready for deployment.

## 🎯 How to Play

### Main Menu
- View your current level progress
- Choose between Hangman or Trivia modes
- See the current biblical event you're exploring

### Hangman Mode
- Guess letters to reveal biblical words and phrases
- Use the hint provided for each word
- If you make too many wrong guesses, the game provides helpful letters
- Complete the word to advance

### Trivia Mode
- Answer 3 questions per level about the current biblical event
- Choose from multiple-choice options
- Learn from detailed explanations for each answer
- All questions help you grow in knowledge, regardless of your answer

### Level Progression
- Complete either game mode to finish a level
- Celebrate your achievement with encouraging messages
- Preview the next biblical event
- Continue your journey through all 5 levels

## 🛠 Technical Details

### Built With
- **React 18.2.0** - Modern React with hooks
- **Anime.js 3.2.1** - Smooth animations and transitions
- **CSS3** - Custom styling with gradients and responsive design
- **ES6+ JavaScript** - Modern JavaScript features

### Project Structure
```
src/
├── components/          # React components
│   ├── MainMenu.js     # Main game menu
│   ├── HangmanGame.js  # Hangman gameplay
│   ├── TriviaGame.js   # Trivia gameplay
│   ├── LevelComplete.js # Level completion screen
│   └── GameComplete.js # Game completion screen
├── hooks/
│   └── useGameState.js # Game state management
├── data/
│   └── gameData.js     # Biblical content and questions
├── styles/             # CSS styling
│   ├── index.css       # Global styles
│   └── App.css         # Component styles
├── App.js              # Main app component
└── index.js            # React entry point
```

### Key Features Implementation

#### No-Lose Mechanics
- **Hangman**: After 6 wrong guesses, the game provides hint letters instead of ending
- **Trivia**: All answers provide learning opportunities with explanations
- **Encouragement**: Positive feedback keeps players motivated

#### Progressive Difficulty
- **Level 1-2**: Basic biblical concepts and well-known stories
- **Level 3-4**: More specific historical details and events
- **Level 5**: Advanced theological concepts and resurrection themes

#### Animations
- **Menu Transitions**: Smooth fade-ins and slide animations
- **Game Feedback**: Visual feedback for correct/incorrect answers
- **Level Completion**: Celebration animations with particle effects
- **Button Interactions**: Hover effects and press animations

## 🎨 Design Philosophy

The game follows EA Sports' commitment to:
- **Accessibility**: Easy to understand for all ages
- **Engagement**: Beautiful visuals and smooth interactions
- **Education**: Learning through interactive gameplay
- **Inclusivity**: Positive, encouraging experience for everyone
- **Quality**: Polished animations and responsive design

## 📱 Responsive Design

The game adapts to different screen sizes:
- **Desktop**: Full layout with side-by-side game modes
- **Tablet**: Optimized button sizes and spacing
- **Mobile**: Stacked layout with touch-friendly controls

## 🔧 Customization

### Adding New Levels
1. Update `BIBLICAL_EVENTS` in `src/data/gameData.js`
2. Add corresponding `HANGMAN_DATA` and `TRIVIA_DATA`
3. Update the level progression logic in `useGameState.js`

### Modifying Game Content
- **Hangman words**: Edit `HANGMAN_DATA` object
- **Trivia questions**: Edit `TRIVIA_DATA` object
- **Biblical events**: Edit `BIBLICAL_EVENTS` array

### Styling Changes
- **Colors**: Modify CSS custom properties in `App.css`
- **Animations**: Adjust anime.js parameters in component files
- **Layout**: Update CSS Grid and Flexbox properties

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Biblical content sourced from public domain scriptures
- Inspired by classic educational games
- Built with modern React best practices
- Designed with accessibility and inclusivity in mind

## 🎯 Future Enhancements

- **Audio**: Background music and sound effects
- **Multiplayer**: Compete with friends in biblical knowledge
- **Achievements**: Unlock badges for completing challenges
- **More Levels**: Expand to cover more biblical events
- **Languages**: Multi-language support for global reach
- **Analytics**: Track learning progress and favorite topics

---

**Enjoy your Biblical Journey! May this game inspire and educate as you explore the greatest stories of faith.** 🙏✨
