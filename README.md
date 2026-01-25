# Civic Pressure

A lightweight civic engagement web app that helps users contact their elected officials and track outreach.

## Features

- **Find Your Officials**: Enter your ZIP code or select your state to see your Governor, Attorney General, and U.S. Senators
- **Script Library**: 6 customizable templates for different types of outreach (FOIA requests, oversight hearings, accountability, etc.)
- **One-Tap Actions**: Call, email, or visit officials' websites directly from the app
- **Outreach Logging**: Track your civic engagement with method, outcome, and notes
- **Dashboard**: View statistics on your engagement over time
- **Privacy-First**: Minimal data collection, no account required

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: CSS (Apple-inspired minimal design)
- **Backend**: Firebase (Firestore for logs, optional)
- **Hosting**: Firebase Hosting (or any static host)

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- (Optional) Firebase CLI for deployment

### Local Development

1. **Clone and install dependencies**:
   ```bash
   git clone <repository-url>
   cd civic-pressure
   npm install
   ```

2. **Configure environment variables** (optional for Firebase):
   ```bash
   cp .env.example .env
   # Edit .env with your Firebase config (or leave empty to use local storage only)
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open** http://localhost:3000 in your browser

The app works without Firebase configuration! Logs will be stored in browser local storage.

## Firebase Setup (Optional)

To enable cloud storage for outreach logs:

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter a project name (e.g., "civic-pressure")
4. Disable Google Analytics (optional)
5. Click "Create project"

### 2. Enable Firestore

1. In your Firebase project, go to "Build" → "Firestore Database"
2. Click "Create database"
3. Choose "Start in production mode"
4. Select a location closest to your users
5. Click "Enable"

### 3. Get Firebase Config

1. Go to Project Settings (gear icon)
2. Scroll to "Your apps" and click the web icon (`</>`)
3. Register your app with a nickname
4. Copy the `firebaseConfig` values

### 4. Add Environment Variables

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 5. Deploy Firestore Rules

```bash
npm install -g firebase-tools
firebase login
firebase init  # Select Firestore, use existing project
firebase deploy --only firestore:rules,firestore:indexes
```

## Deployment

### Build for Production

```bash
npm run build
```

This creates a `dist` folder with optimized static files.

### Deploy to Firebase Hosting

```bash
firebase init hosting  # If not already initialized
firebase deploy --only hosting
```

### Deploy to Other Hosts

The `dist` folder can be deployed to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- etc.

## Updating Officials Data

The officials data is stored in `src/data/officials.json`. To update:

1. Open `src/data/officials.json`
2. Edit the relevant official entry
3. Update the `lastUpdated` field
4. Rebuild and deploy

Each official entry has this structure:

```json
{
  "id": "ca-gov",
  "name": "Gavin Newsom",
  "office": "Governor",
  "state": "CA",
  "party": "D",
  "phone": "(916) 445-2841",
  "website": "https://www.gov.ca.gov",
  "address": "State Capitol, Suite 1173, Sacramento, CA 95814"
}
```

## Project Structure

```
civic-pressure/
├── src/
│   ├── components/       # Reusable UI components
│   ├── data/            # Static data (officials, scripts)
│   ├── hooks/           # Custom React hooks
│   ├── pages/           # Page components
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   ├── App.tsx          # Main app component
│   ├── App.css          # App styles
│   ├── index.css        # Global styles
│   ├── main.tsx         # Entry point
│   └── firebase.ts      # Firebase configuration
├── public/              # Static assets
├── firestore.rules      # Firestore security rules
├── firebase.json        # Firebase configuration
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Firestore Security Rules

The app uses these security rules to protect user data:

- Users can only read/write their own outreach logs (identified by deviceId)
- Log entries are validated for proper structure and field lengths
- Notes are limited to 500 characters
- Method and outcome fields are restricted to valid enum values

## Accessibility

- Keyboard navigable throughout
- ARIA labels and roles where needed
- Sufficient color contrast (WCAG AA)
- Semantic HTML structure
- Skip-to-content link
- Responsive design for all screen sizes

## Privacy

- No account required
- Anonymous device ID (stored in browser)
- Minimal data collection
- Data exportable as CSV
- Users can delete their own logs
- See `/privacy` page in the app for full policy

## License

MIT License - feel free to use, modify, and distribute.

## Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Principles

This tool is designed for **peaceful, lawful civic engagement**:

- Nonviolent: For legal civic participation only
- Nonpartisan: Serves users of all political views
- Privacy-first: Minimal data collection
- Empowering: Provides tools, not directives
