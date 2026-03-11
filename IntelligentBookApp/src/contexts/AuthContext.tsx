import React, { createContext, useState, useEffect, useContext } from 'react';
import { getToken, storeToken, removeToken } from '../utils/storage';
import api from '../config/api';

interface AuthContextData {
  user: any | null;
  token: string | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (username: string, email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStoredData();
  }, []);

  const loadStoredData = async () => {
    try {
      const storedToken = await getToken();
      if (storedToken) {
        // 验证token是否有效
        const response = await api.get('/api/auth/me'); // 需要后端提供该接口
        setUser(response.data);
        setToken(storedToken);
      }
    } catch (error) {
      console.log('Token invalid or expired');
      await removeToken();
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const response = await api.post('/api/auth/login', { email, password });
      const { token, ...userData } = response.data;
      await storeToken(token);
      setToken(token);
      setUser(userData);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || '登录失败');
    }
  };

  const signUp = async (username: string, email: string, password: string) => {
    try {
      const response = await api.post('/api/auth/register', { username, email, password });
      const { token, ...userData } = response.data;
      await storeToken(token);
      setToken(token);
      setUser(userData);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || '注册失败');
    }
  };

  const signOut = async () => {
    await removeToken();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};