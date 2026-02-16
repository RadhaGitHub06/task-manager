const AUTH_TOKEN_KEY = 'authToken';
const REMEMBER_ME_KEY = 'rememberMe';
const USER_EMAIL_KEY = 'userEmail';

export const authService = {
  login: () => {
    // Simulated login - in real app, would call backend API
    localStorage.setItem(AUTH_TOKEN_KEY, 'auth_token_' + Date.now());
    return true;
  },

  logout: () => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem(AUTH_TOKEN_KEY);
  },

  setRememberMe: (email: string, shouldRemember: boolean) => {
    if (shouldRemember) {
      localStorage.setItem(REMEMBER_ME_KEY, 'true');
      localStorage.setItem(USER_EMAIL_KEY, email);
    } else {
      localStorage.removeItem(REMEMBER_ME_KEY);
      localStorage.removeItem(USER_EMAIL_KEY);
    }
  },

  getRememberedEmail: (): string | null => {
    if (localStorage.getItem(REMEMBER_ME_KEY) === 'true') {
      return localStorage.getItem(USER_EMAIL_KEY);
    }
    return null;
  },

  isRemembered: (): boolean => {
    return localStorage.getItem(REMEMBER_ME_KEY) === 'true';
  },
};
