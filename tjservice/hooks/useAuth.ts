import { useState, useEffect } from 'react';
import { useCallback } from 'react';

interface UseAuthState {
  isAuthenticated: boolean;
  user: any | null;
  loading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [state, setState] = useState<UseAuthState>({
    isAuthenticated: false,
    user: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      // Could verify token and fetch user profile here
      setState((prev) => ({
        ...prev,
        isAuthenticated: true,
        loading: false,
      }));
    } else {
      setState((prev) => ({
        ...prev,
        loading: false,
      }));
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setState({
      isAuthenticated: false,
      user: null,
      loading: false,
      error: null,
    });
  }, []);

  return { ...state, logout };
};
