import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  onboardingCompleted: boolean;
  isAdmin: boolean;
  plan: 'free' | 'premium' | 'vip';
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simular verificação de token/sessão
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('cinestream_token');
        if (token) {
          // Simular usuário logado para demonstração
          setUser({
            id: '1',
            email: 'user@cinestream.com',
            name: 'Usuário Demo',
            onboardingCompleted: false,
            isAdmin: false,
            plan: 'free'
          });
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Simular login
      const mockUser: User = {
        id: '1',
        email,
        name: 'Usuário Demo',
        onboardingCompleted: false,
        isAdmin: email === 'admin@cinestream.com',
        plan: 'free'
      };
      
      localStorage.setItem('cinestream_token', 'mock_token');
      setUser(mockUser);
    } catch (error) {
      throw new Error('Falha no login');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string) => {
    setIsLoading(true);
    try {
      // Simular registro
      const mockUser: User = {
        id: '1',
        email,
        name,
        onboardingCompleted: false,
        isAdmin: false,
        plan: 'free'
      };
      
      localStorage.setItem('cinestream_token', 'mock_token');
      setUser(mockUser);
    } catch (error) {
      throw new Error('Falha no registro');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('cinestream_token');
    setUser(null);
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...userData });
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}