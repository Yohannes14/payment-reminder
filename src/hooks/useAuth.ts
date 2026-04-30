import { useState } from 'react';

type User = {
  id: string;
  email: string;
} | null;

export function useAuth() {
  const [user, setUser] = useState<User>(null);

  const login = () => {
    setUser({ id: '1', email: 'test@test.com' });
  };

  const logout = () => {
    setUser(null);
  };

  return {
    user,
    isAuthenticated: !!user,
    login,
    logout,
  };
}
