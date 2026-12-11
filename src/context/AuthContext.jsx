import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../services/authService';
const AuthContext = createContext(null);
export function AuthProvider({children}) {
  const [user,setUser] = useState(null);
  const [loading,setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    authService.session().then(data => { if(active) setUser(data); })
      .catch(() => { if(active) setUser(null); }).finally(() => { if(active) setLoading(false); });
    const expired = () => setUser(null);
    window.addEventListener('pixel:session-expired', expired);
    return () => { active=false; window.removeEventListener('pixel:session-expired', expired); };
  }, []);
  async function login(username,password) { const data=await authService.login(username,password); setUser(data); }
  async function logout() { await authService.logout(); setUser(null); }
  return <AuthContext.Provider value={{user,loading,login,logout}}>{children}</AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }
