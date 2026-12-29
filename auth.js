import firebaseConfig from './firebase-config.js';

const dialog = document.querySelector('#access-dialog');
const accountButton = document.querySelector('#account-button');
const title = document.querySelector('#dialog-title');
const description = document.querySelector('#auth-description');
const details = document.querySelector('#account-details');
const status = document.querySelector('#auth-status');
const googleButton = document.querySelector('#google-sign-in');
const signOutButton = document.querySelector('#sign-out');

for (const button of document.querySelectorAll('[data-sign-in]')) {
  button.addEventListener('click', () => dialog.showModal());
}

function messageFor(error) {
  switch (error.code) {
    case 'auth/popup-closed-by-user':
      return 'Sign-in was cancelled. You can try again.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the sign-in window. Allow pop-ups and try again.';
    case 'auth/unauthorized-domain':
      return 'This website address is not authorized in Firebase yet.';
    case 'auth/network-request-failed':
      return 'Could not connect to Google. Check your connection and try again.';
    default:
      return 'Google sign-in could not be completed. Please try again or check the Firebase setup.';
  }
}

if (!firebaseConfig) {
  status.textContent = 'Google sign-in needs a Firebase project before it can be used.';
} else {
  try {
    const [{ initializeApp }, { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut }] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js'),
    ]);
    const auth = getAuth(initializeApp(firebaseConfig));
    const provider = new GoogleAuthProvider();

    onAuthStateChanged(auth, user => {
      accountButton.textContent = user ? 'Account' : 'Sign in / Register';
      title.textContent = user ? 'Your account' : 'Sign in';
      description.textContent = user
        ? 'You are signed in. Purchases and access requests are not connected yet.'
        : 'Sign in with Google. Purchases and access requests are not connected yet.';
      details.hidden = !user;
      details.textContent = user ? [user.displayName, user.email].filter(Boolean).join(' — ') : '';
      googleButton.hidden = Boolean(user);
      googleButton.disabled = false;
      signOutButton.hidden = !user;
      signOutButton.disabled = false;
      status.textContent = '';
    }, error => {
      status.textContent = messageFor(error);
      googleButton.disabled = true;
      console.error('Firebase authentication state error:', error.code || 'unknown');
    });

    googleButton.addEventListener('click', async () => {
      googleButton.disabled = true;
      status.textContent = 'Opening Google sign-in…';
      try {
        await signInWithPopup(auth, provider);
      } catch (error) {
        status.textContent = messageFor(error);
        googleButton.disabled = false;
        if (error.code !== 'auth/popup-closed-by-user') {
          console.error('Google sign-in failed:', error.code || 'unknown');
        }
      }
    });

    signOutButton.addEventListener('click', async () => {
      signOutButton.disabled = true;
      status.textContent = 'Signing out…';
      try {
        await signOut(auth);
      } catch (error) {
        status.textContent = messageFor(error);
        signOutButton.disabled = false;
        console.error('Sign-out failed:', error.code || 'unknown');
      }
    });
  } catch (error) {
    status.textContent = 'Google sign-in could not be loaded. Check your connection and Firebase setup.';
    console.error('Firebase could not be initialized:', error.code || error.message);
  }
}
