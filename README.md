# Dayzy - Cross-Platform Habit Tracker 📱

A beautiful, cross-platform habit and task tracking app built with React Native and Expo. Converted from the original Next.js web application to provide a seamless mobile experience.

## Features ✨

- **Daily Habits & Tasks**: Track your daily routines and one-time tasks
- **Weekly Planning**: Manage weekly tasks with priorities and deadlines  
- **Monthly Goals**: Set and track progress on monthly objectives
- **Custom Projects**: Organize tasks into themed projects with progress tracking
- **Beautiful UI**: Gradient backgrounds and smooth animations
- **Cross-Platform**: Runs on iOS, Android, and Web

## Tech Stack 🛠️

- **React Native** with Expo
- **TypeScript** for type safety
- **React Navigation** for navigation
- **Expo Linear Gradient** for beautiful backgrounds
- **React Native Vector Icons** for iconography
- **React Native Reanimated** for animations

## Prerequisites 📋

Before running this app, make sure you have:

- Node.js (v18+ recommended)
- npm or yarn package manager
- Expo CLI: `npm install -g @expo/cli`
- For iOS: Xcode (Mac only)
- For Android: Android Studio with SDK

## Installation & Setup 🚀

1. **Clone and navigate to the project:**
   ```bash
   cd dayzy-mobile
   npm install
   ```

2. **Start the development server:**
   ```bash
   npx expo start
   ```

3. **Choose your platform:**
   - Press `i` for iOS simulator (Mac only)
   - Press `a` for Android emulator
   - Press `w` for web browser
   - Scan QR code with Expo Go app on your physical device

## Running on Physical Devices 📱

### Android Device
1. Install **Expo Go** from Google Play Store
2. Enable Developer Options and USB Debugging on your Android device
3. Connect device via USB or ensure both device and computer are on same WiFi
4. In the Expo dev server, scan the QR code with Expo Go app

### iOS Device  
1. Install **Expo Go** from App Store
2. Ensure your iPhone and computer are on the same WiFi network
3. In the Expo dev server, scan the QR code with your iPhone camera
4. Tap the notification to open in Expo Go

## Running on Emulators 🖥️

### Android Emulator (You have Android Studio running)
1. Open Android Studio
2. Start your Android Virtual Device (AVD)
3. Run: `npx expo start`
4. Press `a` to open in Android emulator

### iOS Simulator (Mac only)
1. Install Xcode from Mac App Store
2. Run: `npx expo start`
3. Press `i` to open in iOS simulator

## Building for Production 🏗️

### Android APK/AAB
```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Build for Android
eas build --platform android

# Or build locally (requires Android SDK)
npx expo run:android --variant release
```

### iOS IPA
```bash
# Build for iOS (requires Apple Developer Account)
eas build --platform ios

# Or build locally (requires Xcode)
npx expo run:ios --configuration Release
```

## Project Structure 📁

```
dayzy-mobile/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Card.tsx
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Badge.tsx
│   ├── screens/            # Main app screens
│   │   ├── DailyScreen.tsx
│   │   ├── WeeklyScreen.tsx
│   │   ├── MonthlyScreen.tsx
│   │   └── ProjectsScreen.tsx
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   └── utils/              # Utility functions
├── App.tsx                 # Main app component with navigation
├── app.json               # Expo configuration
└── package.json           # Dependencies and scripts
```

## Key Components 🧩

### Navigation
- **Bottom Tab Navigation**: Easy switching between Daily, Weekly, Monthly, and Projects
- **Custom Icons**: Ionicons with active/inactive states
- **Themed Colors**: Purple primary theme throughout

### Screens
- **DailyScreen**: Manage daily habits and tasks with progress tracking
- **WeeklyScreen**: Weekly tasks with priority levels and due dates  
- **MonthlyScreen**: Monthly goals with progress bars and categories
- **ProjectsScreen**: Custom projects with task breakdowns

### UI Components
- **Card**: Container component with shadows and rounded corners
- **Button**: Customizable button with multiple variants and sizes
- **Input**: Text input with consistent styling
- **Badge**: Small labels for categories, priorities, etc.

## Customization 🎨

### Colors
The app uses a purple-based theme. To customize colors, update the color values in:
- Component StyleSheets
- LinearGradient color arrays
- Icon tint colors

### Adding New Features
1. Create new screen in `src/screens/`
2. Add navigation route in `App.tsx`
3. Create any new components in `src/components/`
4. Update TypeScript types in `src/types/`

## Troubleshooting 🔧

### Common Issues

**Metro bundler issues:**
```bash
npx expo start --clear
```

**Android emulator not detected:**
- Ensure Android Studio is running
- Check that virtual device is started
- Verify Android SDK path in environment variables

**iOS simulator issues:**
- Ensure Xcode is installed (Mac only)
- Try resetting simulator: Device → Erase All Content and Settings

**Expo Go connection issues:**
- Ensure devices are on same WiFi network
- Try switching to tunnel mode: `npx expo start --tunnel`
- Restart Expo development server

## Performance Tips 🚄

- Use `React.memo` for expensive components
- Implement `FlatList` for large data sets
- Optimize images and use appropriate formats
- Enable Hermes JavaScript engine for Android (already configured)

## Contributing 🤝

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a Pull Request

## License 📄

This project is licensed under the MIT License - see the LICENSE file for details.

## Support 💬

If you encounter any issues:
1. Check this README for troubleshooting steps
2. Review Expo documentation: https://docs.expo.dev/
3. Check React Navigation docs: https://reactnavigation.org/

---

**Happy habit tracking! 🎯** 