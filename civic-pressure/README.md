# Civic Pressure

A lightweight, lawful civic engagement web app that helps users contact their elected officials and track outreach.

## Features

- **Find Your Officials**: Enter your ZIP code or select your state to see your Governor, Attorney General, and U.S. Senators
- **Outreach Scripts**: 6 professionally written templates for common civic engagement scenarios
- **One-Tap Actions**: Call, email, or visit official websites with a single tap
- **Outreach Logging**: Track your civic engagement with automatic prompts after each action
- **Dashboard**: View your engagement statistics over time
- **Privacy-First**: No account required, minimal data collection

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Plain CSS with CSS custom properties
- **Backend**: Firebase (Firestore)
- **Hosting**: Firebase Hosting

## Setup Instructions

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" and follow the setup wizard
3. Once created, go to Project Settings > General
4. Scroll down to "Your apps" and click the web icon (</>)
5. Register your app and copy the config values

### 2. Enable Firestore

1. In Firebase Console, go to Firestore Database
2. Click "Create database"
3. Choose "Start in production mode"
4. Select a location closest to your users

### 3. Deploy Firestore Rules

```bash
npm install -g firebase-tools
firebase login
firebase init firestore
firebase deploy --only firestore:rules
```

### 4. Configure Environment

1. Copy `.env.example` to `.env`
2. Fill in your Firebase config values:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 5. Install and Run Locally

```bash
npm install
npm run dev
```

The app will be available at http://localhost:3000

### 6. Build and Deploy

```bash
npm run build
firebase deploy --only hosting
```

## Updating Officials Data

Officials data is stored in `src/data/officials.json`. This file contains:

- **states**: ZIP code prefix to state mappings
- **officials**: Array of officials with their contact information

To update an official:

1. Open `src/data/officials.json`
2. Find the official by their `id` (e.g., "ca-gov" for California Governor)
3. Update the relevant fields
4. Rebuild and redeploy

The data structure for each official:

```json
{
  "id": "state-office",
  "state": "ST",
  "office": "Office Title",
  "name": "Full Name",
  "party": "D|R|I",
  "phone": "(xxx) xxx-xxxx",
  "website": "https://..."
}
```

## Firestore Security Rules

The included rules (`firestore.rules`) ensure:

- Users can only read/write their own outreach logs
- All fields are validated for type and length
- Method and outcome fields are restricted to allowed values
- No other collections can be accessed

## Project Structure

```
civic-pressure/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── EffectiveTips.tsx
│   │   ├── Layout.tsx
│   │   ├── LocationPicker.tsx
│   │   ├── LogModal.tsx
│   │   ├── OfficialCard.tsx
│   │   └── ScriptCard.tsx
│   ├── context/
│   │   └── AppContext.ts
│   ├── data/
│   │   ├── officials.json
│   │   └── scripts.ts
│   ├── pages/
│   │   ├── About.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Home.tsx
│   │   ├── Log.tsx
│   │   ├── Privacy.tsx
│   │   └── Scripts.tsx
│   ├── styles/
│   │   └── index.css
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── csv.ts
│   │   ├── deviceId.ts
│   │   ├── location.ts
│   │   └── templates.ts
│   ├── App.tsx
│   ├── firebase.ts
│   └── main.tsx
├── .env.example
├── .gitignore
├── firebase.json
├── firestore.rules
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## License

MIT
