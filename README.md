# React Native Payslips App

A React Native application for managing and viewing payslips with native file download capabilities.

## Tech Stack & Library Choices

### Framework
- **Expo (SDK ~54)** – Chosen for its faster project setup, easier development workflow, and extensive library ecosystem. The Expo Go app allows for quick testing without native builds.
- **React Native 0.81.5** – Core framework via Expo.
- **TypeScript 5.9** – Required by the task; provides better code completion and type safety throughout the app.

### Navigation
- **expo-router** – File-based routing that eliminates boilerplate navigation code. Simply creating files in the `app/` folder sets up routes automatically.

### File Handling
- **expo-file-system** – Used for reading bundled assets and saving files to device storage. Works seamlessly with Expo's ecosystem.
- **expo-asset** – Handles bundling and accessing the payslip PDF/image files included with the app.

### UI & UX
- **React Native core components** – No additional UI library. Kept lightweight with native components only.
- **expo-haptics** – Included by default in Expo template (not actively used).

### Testing
- **Jest + jest-expo** – Standard React Native testing setup that works reliably with Expo projects.
- **@testing-library/react-native** – For component testing with a focus on user behavior rather than implementation details.

### Code Quality
- **Biome** – Replaces ESLint/Prettier. Much faster with a better developer experience.

## Prerequisites

- **Node.js** v22+ (tested with v22.21.1)
- **Yarn** 1.22+ (tested with 1.22.22)
- **Expo CLI** – Install globally: `npm install -g expo-cli`
- **iOS** – macOS with Xcode required
- **Android** – Android Studio with an emulator or physical device

## How to Run

1. **Install dependencies:**
   ```bash
   yarn install
   ```

2. **Generate native code (first time only):**
   ```bash
   npx expo prebuild --clean
   ```

3. **Run on iOS:**
   ```bash
   yarn ios
   ```

   **Run on Android:**
   ```bash
   yarn android
   ```

4. **Start the dev server:**
   ```bash
   yarn start
   ```

5. **Run tests:**
   ```bash
   yarn test
   ```

## Features

- Scrollable list of payslips with date ranges
- Sort by newest or oldest first
- Text search and year filter
- Payslip details screen with file type indicator
- Download payslips to device storage
- Success/error feedback via alerts

## Architecture

The app follows a pragmatic, non-overengineered approach:

- **File-based routing** – Screens are files in the `app/` directory
- **In-memory state** – No Redux/Zustand; React hooks suffice for this scale
- **Decoupled pure functions** – Utilities are organized as standalone functions for easier testing
- **Mock data** – JSON file simulates what would come from an API

### Native File Handling

- **Android** – Uses `Directory.pickDirectoryAsync()` to prompt user to select Downloads folder. This avoids runtime permission declarations and works with modern scoped storage.
- **iOS** – Saves to the app's document directory (`Paths.document`).
- Both platforms handle filename conflicts by appending ` (1)`, ` (2)`, etc.

## Known Limitations

- **Preview feature** – `expo-web-browser` is installed but the "Open / Preview" action is not yet implemented.
- **UI polish** – Functional but minimal styling; could be enhanced for a more polished mobile experience.

## Future Improvements

- Implement the file preview/open action using `expo-web-browser`
- Enhance UI with better styling, animations, and accessibility
- Add more comprehensive error handling for edge cases
- Increase test coverage beyond core utilities

---

Built with a focus on simplicity, type safety, and native platform integration.
