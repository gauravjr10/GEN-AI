import { createContext, useContext } from "react";
import { AuthContext } from "../auth.context";
import { login, logout, getMe, register } from "../services/auth.api";
import { useEffect } from "react";

export const useAuth = () => {
    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading } = context

    const handleLogin = async ({ email, password }) => {
        setLoading(true)
        try {
            const data = await login({ email, password })
            setUser(data.user)
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)

        }

    }
    const handleregister = async ({ email, username, password }) => {
        setLoading(true)
        try {
            const data = await register({ email, password, username })
            setUser(data.user)
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)

        }

    }
    const handleLogout = async () => {
        setLoading(true)
        try {
            await logout()
            setUser(null)
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)

        }

    }
   useEffect(() => {
  const getAndSetUser = async () => {
    setLoading(true);
    try {
      const data = await getMe();
      setUser(data.user); // backend returns { user: {...} }
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };
  getAndSetUser();
}, []);

    return { loading, user, handleLogin, handleLogout, handleregister }

}