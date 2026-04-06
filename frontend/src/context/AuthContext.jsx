import { createContext, useContext, useReducer, useEffect } from 'react';
import { authApi } from '../services/apiClient';

const AuthContext = createContext(null);

const initialState = {
  user: null,
  token: null,
  isLoading: true,
  isAuthenticated: false,
};

function authReducer(state, action) {
  switch (action.type) {
    case 'AUTH_INIT':
      return { ...state, user: action.payload.user, token: action.payload.token, isAuthenticated: true, isLoading: false };
    case 'AUTH_INIT_FAILED':
      return { ...state, user: null, token: null, isAuthenticated: false, isLoading: false };
    case 'LOGIN':
      return { ...state, user: action.payload.user, token: action.payload.token, isAuthenticated: true };
    case 'LOGOUT':
      return { ...initialState, isLoading: false };
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Restore session from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('finance_token');
    const userRaw = localStorage.getItem('finance_user');

    if (token && userRaw) {
      try {
        const user = JSON.parse(userRaw);
        dispatch({ type: 'AUTH_INIT', payload: { user, token } });
      } catch {
        dispatch({ type: 'AUTH_INIT_FAILED' });
      }
    } else {
      dispatch({ type: 'AUTH_INIT_FAILED' });
    }
  }, []);

  const login = async (credentials) => {
    const res = await authApi.login(credentials);
    const { user, token } = res.data.data;
    localStorage.setItem('finance_token', token);
    localStorage.setItem('finance_user', JSON.stringify(user));
    dispatch({ type: 'LOGIN', payload: { user, token } });
    return user;
  };

  const register = async (data) => {
    const res = await authApi.register(data);
    const { user, token } = res.data.data;
    localStorage.setItem('finance_token', token);
    localStorage.setItem('finance_user', JSON.stringify(user));
    dispatch({ type: 'LOGIN', payload: { user, token } });
    return user;
  };

  const logout = () => {
    localStorage.removeItem('finance_token');
    localStorage.removeItem('finance_user');
    dispatch({ type: 'LOGOUT' });
  };

  const value = {
    ...state,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

export default AuthContext;
