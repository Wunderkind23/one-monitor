import { createContext, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "./useLocalStorage";
import { useSessionStorage } from "./useSessionStorage";
import config from '../AppConfig.js';

const AuthContext = createContext();
const homePagePath = config["default-module"] + Object.keys(config["endpoints"]["oneMonitor_api_paths"])[0]

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage("user", null);
  const [loginSession, setLoginSession] = useLocalStorage("oneMonitorLogin", null);
  const [AuthToken, setAuthToken] = useLocalStorage("oneMonitorAuth", null);
  const navigate = useNavigate();

  // call this function when you want to authenticate the user - it doesn't need to be asynchronous because it needs to set session token before passing the url
  const firstAuth = (data) => {
    setLoginSession(data.firstToken)
    setUser(data.respEmail);
    navigate('/validate-token/'+ data.firstToken);
  };

  // call this function when you want to validate token for 2FA
  const secondAuth = (data) => {
    setAuthToken(data.verifiedToken)
    window.location.href = '/one-monitor-v2/'+ homePagePath;
  };

  const logout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

  const resetStore = () => {
    localStorage.clear();
  };

  

  return <AuthContext.Provider value={{ user, loginSession, AuthToken, firstAuth, secondAuth, logout, resetStore }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};