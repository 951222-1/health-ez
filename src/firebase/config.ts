// In a real-world scenario, you would not hardcode this, but rather use environment variables.
// For this prototype, we'll keep it simple.
// The __firebase_config variable is injected by the platform.
const firebaseConfigStr = typeof (global as any).__firebase_config !== 'undefined' 
    ? (global as any).__firebase_config 
    : process.env.NEXT_PUBLIC_FIREBASE_CONFIG;

if (!firebaseConfigStr) {
    console.warn(`
      Firebase config not found. 
      This is expected in local development if you haven't set up your own Firebase project.
      The app will use mock data. In production, this needs to be set.
    `);
}

export const firebaseConfig = firebaseConfigStr ? JSON.parse(firebaseConfigStr) : {};
