import { createContext, useContext, useState, useEffect } from "react";
import { API_URLS } from "../config/apiUrls";
import api from "../api";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // boot loading of auth/me

  // On boot: ask the server who we are (cookie is sent automatically)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(API_URLS.auth.me);
        if (!cancelled) setUser(res.data.user);
      } catch {
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // useEffect(()=> {
  //  let cancelled = false
  //  (async()=>{
  //     try {
  //         const res = await api.get(API_URLS.auth.me)
  //         if(!cancelled){
  //           setUser(res.data.user)
  //         }

  //     } catch (error) {
  //         if(!cancelled){
  //             setUser(null)
  //         }
  //     } finally{
  //         if (!cancelled) {setLoading(false)};
  //     }
  //  })()

  //  return ()=> {cancelled = true}
  // },[])

  async function login(email, password) {
    const res = await api.post(API_URLS.auth.login, { email, password });
    setUser(res.data.user);
    return res.data.user;
  }

  async function signup(payload) {
    const res = await api.post(API_URLS.auth.signup, payload);
    setUser(res.data.user);
    return res.data.user;
  }

  async function logout() {
    try {
      await api.post(API_URLS.auth.logout);
    } catch (error) {
      setUser(null);
    }
  }

  const value = {
    user,
    loading,
    isAdmin: user?.role === "admin",
    login,
    logout,
    signup,
  };

  return <UserContext.Provider value={value}> {children}</UserContext.Provider>;
}

export function useUser() {
  return useContext(UserContext);
}
