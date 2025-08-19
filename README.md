# One Piece: Spinverse Character Generator

A web-based One Piece themed character creator where players spin animated wheels to randomly generate every aspect of their pirate, marine, or revolutionary character.

## Project Structure

```
src/
├── components/           # React components
│   ├── Wheel/           # Wheel-related components
│   ├── Character/       # Character generation components
│   ├── Battle/          # Battle system components
│   └── UI/              # UI utility components
├── data/                # Data configurations
│   ├── wheels/          # Wheel configurations
│   └── onePieceContent/ # One Piece universe data
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
└── styles/              # SCSS styling
    └── components/      # Component-specific styles
```

## Features (Planned)

- 🎰 Interactive spinning wheels with One Piece theming
- 🏴‍☠️ 7-tier rarity system for character attributes
- ⚔️ Battle system for character comparison
- 🍃 Devil Fruit conditional wheel system
- 🗡️ Weapon and fighting style generation
- 💪 Haki abilities and power scaling
- 📊 Character sheet export/import
- 🎲 Luck modifier system

## Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm start`
3. Open [http://localhost:3000](http://localhost:3000)

## Technology Stack

- React 18 with TypeScript
- Framer Motion for animations
- SCSS for styling
- HTML5 Canvas for wheel rendering
- LocalStorage for data persistence

## Development Status

This project is currently in development. Core interfaces and project structure have been established. Individual features will be implemented incrementally according to the task list.