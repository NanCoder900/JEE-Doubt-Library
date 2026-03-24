# JEE Doubt Library

A personal JEE doubt tracker with Google login, cross-device sync via Firestore, and image uploads via Cloudinary.

## Stack
- React 18 + Vite
- Firebase Auth (Google login)
- Firestore (doubt storage)
- Cloudinary (image uploads)
- React Router v6
- PWA installable (vite-plugin-pwa)

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Add credentials
Copy `.env.example` to `.env` and fill in your values:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...

VITE_CLOUDINARY_CLOUD_NAME=...
VITE_CLOUDINARY_UPLOAD_PRESET=...
```

### 3. Firebase setup
1. [console.firebase.google.com](https://console.firebase.google.com) → New project
2. **Authentication** → Sign-in method → Enable Google
3. **Firestore** → Create database → Start in test mode
4. Add your domain to Authorized domains (Authentication → Settings)

### 4. Cloudinary setup
1. [cloudinary.com](https://cloudinary.com) → Free account
2. Dashboard → copy Cloud name
3. Settings → Upload → Add upload preset → set to **Unsigned** → copy name

### 5. Run locally
```bash
npm run dev
```

### 6. Deploy to Netlify
```bash
npm run build
```
Drag the `dist/` folder to Netlify, or connect your GitHub repo.
Add your env variables in Netlify → Site settings → Environment variables.

Also add your Netlify domain to Firebase → Authentication → Authorized domains.

## Firestore Rules (set after testing)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/doubts/{doubtId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Project Structure
```
src/
├── firebase/config.js       # Firebase init
├── cloudinary/upload.js     # Image upload + compression
├── hooks/
│   ├── useAuth.js           # Auth state
│   └── useDoubts.js         # Firestore CRUD
├── data/chapters.js         # All JEE chapters
├── components/
│   ├── AddDoubtModal.jsx    # Add doubt form
│   └── DoubtCard.jsx        # Doubt list card
├── pages/
│   ├── Login.jsx            # Google login screen
│   ├── Home.jsx             # Subject overview + search
│   ├── Subject.jsx          # Chapter list
│   └── Chapter.jsx          # Doubt list + detail
├── App.jsx                  # Routing + auth gate
└── index.css                # All styles (CSS variables)
```
