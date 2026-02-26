📱 Cross-Platform Recipe App

A cross-platform React Native application built with TypeScript (strict mode) demonstrating clean architecture, scalable state management, optimized performance, and platform-aware UI for both iOS and Android.

✨ Features
Recipe List Screen

Optimized FlatList

Displays recipe name, thumbnail, and description

Debounced search (300ms) by name or ingredients

Loading and error states

Navigation to recipe detail screen

Recipe Detail Screen

Displays:

Recipe name

Ingredients list

Numbered instructions

Favorite toggle button with visual feedback

Favorites persist using AsyncStorage

Favorites Screen

Displays all favorited recipes

Navigate to recipe detail from favorites


🛠 Tech Stack

React Native

TypeScript (Strict Mode Enabled)

React Navigation

Redux (State Management)

AsyncStorage (Persistence)

json-server (Mock Backend)

react-native-safe-area-context

🏗 Architecture
Folder Structure

src/

api/ → Service layer (API abstraction)

components/ → Reusable UI components

hooks/ → Custom reusable hooks

models/ → TypeScript interfaces & types

navigation/ → Typed navigation setup

screens/ → Feature-based screen organization

store/ → redux store

theme/ → Design constants

Architecture Approach

This project follows a hybrid feature + layered architecture:

API logic isolated in /api

Business logic abstracted into custom hooks

Global state managed via Zustand store

Presentation layer separated into screens and reusable components

This structure ensures scalability and maintainability as the app grows.

🧠 State Management Decision

Redux was chosen because:

Clean and scalable architecture

Built-in persistence middleware

Avoids unnecessary re-renders

Simpler developer experience

Favorites are persisted using Zustand's persist middleware with AsyncStorage.

⚙️ Setup Instructions
1. Clone Repository

git clone <repository-url>
cd recipe-app

2. Install Dependencies

npm install

or

yarn install

3. Start Backend (json-server)

Install json-server if needed:

npm install -g json-server

Run the server:

npx json-server --watch db.json --port 3001

Server runs at:

http://localhost:3001

Android Emulator Note

For Android emulator, use:

http://10.0.2.2:3001

instead of localhost in the API base URL.

4. Run iOS

npx react-native run-ios

or (Expo)

npx expo start

5. Run Android

npx react-native run-android

🔍 Technical Highlights
TypeScript Strict Mode

strict: true

noImplicitAny: true

strictNullChecks: true

Fully typed:

Navigation params

API responses

Component props

Store state

Custom hooks

No any types used.

Custom Hooks

useRecipes → Data fetching with loading/error handling

useRecipeSearch → Debounced search logic

useFavorites → Favorites abstraction

useDebouncedValue → Reusable debounce utility

🚀 Performance Optimizations

React.memo for list items

Optimized FlatList:

keyExtractor

initialNumToRender

windowSize

removeClippedSubviews

getItemLayout

useMemo and useCallback to prevent unnecessary re-renders

Debounced search (300ms)

🗃 Data Source

Uses json-server with db.json containing at least 10 recipes structured as:

id

name

description

ingredients (string array)

instructions (string array)

imageUrl

📌 Known Limitations / Trade-offs

Recipe detail screen reuses list data instead of separate fetch endpoint

No pagination implemented (not required for current dataset size)

No image caching

No offline-first support

No CI/CD pipeline

📸 Screenshots

Add screenshots of:

iOS Simulator


Android Emulator



🧹 Code Quality

No commented-out code

No unused imports

Strict TypeScript

ESLint and Prettier recommended

Clean commit history

Meaningful naming conventions