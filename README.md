# Master Owner App (React Native + Expo + TypeScript)

Mobile application for the assessment test.  
This app displays a list of owners and their cats, supports marking favorites (persistent), sorting, and selecting a master owner.  
The UI follows the provided Figma design.

Backend repository: master-owner-api

---

## Features

### Core Requirements
- List of owners
- Sort by Name (Ascending/Descending)
- Show number of cats for each owner
- Owner Detail page
- Make Master button
- Master owner displayed at the top
- Favorites stored persistently with AsyncStorage
- Favorites synced across screens
- Smooth navigation using React Navigation

### UI and Structure
- High fidelity styling based on Figma
- Reusable components (Avatar, OwnerItem, MasterHeader)
- Centralized theming (colors, spacing)
- Scalable for large lists (FlatList, windowing)
- SVG icons supported via react-native-svg

### Testing
- Jest + React Native Testing Library
- Testable logic (useFavorites, useMaster, API client)

---

## Tech Stack

- Expo (React Native)
- TypeScript
- React Navigation (native stack)
- AsyncStorage
- react-native-svg
- Jest + Testing Library

---

## Project Structure

src/
  api/               API client
  components/        UI components
  context/           FavoritesProvider, MasterProvider
  hooks/             useFavorites, useMaster
  screens/           OwnersList, OwnerDetail
  theme/             Colors, spacing
  types/             TypeScript types

assets/
  icons/             SVG icons

App.tsx

---

## Running the App

1. Install dependencies:
npm install


2. Start the app:
npx expo start

Open using:
- iOS Simulator  
- Android Emulator  
- Expo Go on physical device

---

## Backend Setup (Required)

Start backend:
cd master-owner-api
npm install
npm run dev


App automatically connects to:
- iOS simulator: http://localhost:4000
- Android emulator: http://10.0.2.2:4000

Configured inside src/api/client.ts

---

## Persistent Data

### Favorites
- Stored using AsyncStorage  
- Key: masterOwnerApp:favorites_v1  
- Shared across screens  
- Restored on app load

### Master Owner
- Managed by MasterProvider
- Synced with backend using:
  PATCH /owners/:id/master
- Automatically refreshed after update


👤 Author
Jordy Andreas



