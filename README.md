# Assignment 4 – App Grid

## Overview

This project is a React Native mobile application developed for Assignment 4. It recreates a simple app-launcher interface with a two-column grid of five app cards: **Calls, Camera, Messages, Music, and Photos**. Each card displays an app icon and label. Selecting a card opens a detail screen with a message for that app.

The interface is designed to resemble the assignment's reference image, using a light gray background, large white cards, and rounded app icons.

## Features

- **Two-column grid:** Displays the five apps using React Native's `FlatList` with `numColumns={2}`.
- **Responsive layout:** Uses `useWindowDimensions()` to calculate card widths and adjust to changes in screen size or orientation.
- **Reusable cards:** A single `Card` component displays each app's icon, title, and press interaction.
- **Local images:** Loads app icons from PNG files stored in the project assets.
- **Screen navigation:** Uses React Navigation's native stack to move between the home and detail screens.
- **Dynamic details:** Passes the selected app's ID to the detail screen, which looks up and displays the corresponding message.
- **Back navigation:** Uses the native stack header's back button to return to the grid.

## Technologies Used

- React Native
- Expo
- TypeScript
- React Navigation (Native Stack)

## Project Structure

```text
Assignment4/
├── assets/
│   └── icons/                 # PNG app icons
├── components/
│   └── Card.tsx               # Reusable app card
├── data/
│   └── dummy_data.ts          # App titles, icons, colors, and messages
├── screens/
│   ├── HomeScreen.tsx         # Responsive two-column app grid
│   └── DetailScreen.tsx       # Selected app's message
├── App.tsx                    # Navigation setup
├── navTypes.ts                # Typed navigation parameters
├── app.json                   # Expo configuration
├── package.json               # Dependencies and scripts
└── README.md
```

> Folder names and paths may differ slightly depending on the final project setup.

## Getting Started

### Prerequisites

- Node.js and npm
- Expo Go or an Android/iOS emulator

### Installation

1. Clone the repository and open the project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Expo development server:

   ```bash
   npx expo start
   ```

4. Open the app in an emulator or scan the QR code with Expo Go.

## How It Works

1. `HomeScreen.tsx` reads the app information from `dummy_data.ts`.
2. `FlatList` displays the items in two columns, rendering each one with `Card.tsx`.
3. `useWindowDimensions()` provides the screen width, which is used to size the cards consistently.
4. When a card is pressed, the app navigates to `DetailScreen.tsx` and passes the selected `appId`.
5. The detail screen finds the matching app, displays its message, and updates the navigation header to show the app's name.
6. The user can return to the grid using the back button.

## Testing

The following items should be verified before submission:

- [ ] All five app cards appear in the correct order.
- [ ] Icons and labels display correctly.
- [ ] Cards remain aligned in a two-column grid when the device rotates.
- [ ] Each card opens its corresponding detail screen.
- [ ] Each detail screen displays the correct message and title.
- [ ] The back button returns to the home screen.
- [ ] The app runs without errors.
- [ ] A video demonstration is recorded for submission.

## Assignment Notes

The application focuses on reusable React Native components, responsive layouts, local image assets, and navigation with typed route parameters. The visual design follows the instructor's app-grid reference.
