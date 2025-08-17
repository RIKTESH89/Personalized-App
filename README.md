# LifeSync - Lifestyle Assistant Mobile App

A beautiful React Native Expo application with comprehensive internationalization support.

## Features

- **Home Screen**: Personal dashboard with contextual recommendations
- **Work Mode**: Productivity tracking, meeting reminders, and work tools
- **Gym Session**: Fitness tracking, workout planning, and music suggestions
- **Shopping Mode**: Product browsing, cart management, and smart shopping tips
- **Internationalization**: Complete i18n support with externalized text configuration

## Internationalization System

### Text Configuration

All user-facing text is externalized in `config/strings.json` with the following structure:

```json
{
  "screens": {
    "home": { /* Home screen text */ },
    "work": { /* Work screen text */ },
    "gym": { /* Gym screen text */ },
    "shopping": { /* Shopping screen text */ }
  },
  "common": {
    "navigation": { /* Common navigation text */ },
    "buttons": { /* Reusable button text */ },
    "loading": { /* Loading states */ },
    "errors": { /* Error messages */ }
  }
}
```

### Usage in Components

The `useStrings` hook provides easy access to localized text:

```typescript
import { useStrings } from '@/hooks/useStrings';

function MyComponent() {
  const { getScreenString, getCommonString } = useStrings();
  
  return (
    <Text>{getScreenString('home', 'title', 'Default Title')}</Text>
  );
}
```

### Key Features

- **Fallback Support**: Each string call includes a fallback value
- **Parameter Interpolation**: Support for dynamic values like `{time}` and `{count}`
- **Caching**: Strings are cached after first load for performance
- **Error Handling**: Graceful degradation if strings fail to load
- **Type Safety**: Full TypeScript support with proper typing

### Adding New Languages

To add support for additional languages:

1. Create new JSON files (e.g., `strings-es.json`, `strings-fr.json`)
2. Update the `useStrings` hook to detect user language preference
3. Load the appropriate strings file based on locale

## Installation & Setup

```bash
npm install
npm run dev
```

## Project Structure

```
app/
├── (tabs)/
│   ├── _layout.tsx      # Tab navigation
│   ├── index.tsx        # Home screen
│   ├── work.tsx         # Work mode screen
│   ├── gym.tsx          # Gym session screen
│   └── shopping.tsx     # Shopping screen
├── _layout.tsx          # Root layout
└── +not-found.tsx       # 404 screen

config/
└── strings.json         # Internationalization text

hooks/
└── useStrings.ts        # Text loading hook
```

## Navigation Flow

1. **Home Screen** → Central hub with user profile and mode selection
2. **Tab Navigation** → Access all main screens via bottom tabs
3. **Mode Buttons** → Quick access to specific functionality
4. **Back Navigation** → Consistent back button behavior across screens

## Design System

- **Color Palette**: Purple gradients with accent colors (blue, coral, pink)
- **Typography**: Consistent font weights and sizes across screens
- **Layout**: Card-based design with proper spacing and hierarchy
- **Interactions**: Smooth animations and visual feedback
- **Responsive**: Optimized for various mobile screen sizes

## Text Management Benefits

- **Easy Updates**: Change text without touching code
- **Consistency**: Centralized text management prevents duplicates
- **Localization Ready**: Simple to add new languages
- **Maintainability**: Clear separation of content and logic
- **Version Control**: Track text changes independently from code