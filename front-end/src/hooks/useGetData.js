import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import configuration from '../AppConfig.js';
import { useAuth } from "../hooks/useAuth";

const environment = import.meta.env.VITE_ENV
const apiKey = environment==="dev"?  import.meta.env.VITE_DEV_API_KEY: import.meta.env.VITE_PROD_API_KEY
const appName = environment==="dev"?  import.meta.env.VITE_DEV_APP_NAME: import.meta.env.VITE_PROD_APP_NAME
const authorize_url = configuration['endpoints']['authorizeUser'][environment]
const base_url_monitoring = configuration["endpoints"]["oneMonitor_base_endpoint"][environment]["monitoring"]
const base_url_others = configuration["endpoints"]["oneMonitor_base_endpoint"][environment]["others"]


export const useGetData = (apiName) => {
    const navigate = useNavigate();
    const api_path = configuration["endpoints"]["oneMonitor_api_paths"][apiName]
    const data_refresh_monitoring = 120000; // milliseconds == 2 minutes
    const [modulePermissions, setModulePermissions] = useState({});
    const { AuthToken } = useAuth();
    const [isLoadingAll, setIsLoadingAll] = useState(false);
    const [pageData, setPageData] = useState([]);
    const [retrying, setRetrying] = useState(null);
    const [retryCount, setRetryCount] = useState(0);
    const [authRetrying, setAuthRetrying] = useState(null);
    const [authRetryCount, setAuthRetryCount] = useState(0);
    const [error, setError] = useState('');
    

    const fetchWithRetry = async (url, retries = 2, delay = 10000) => {
        try {
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
          };
          return response;
        } catch (error) {
          if (retries > 0) {
            setRetrying(error.message + ' Retrying...')
            setRetryCount(retries)
            await new Promise(resolve => setTimeout(resolve, delay));
            return fetchWithRetry(url, retries - 1, delay);
          } else {
            const errMsg = typeof(error)!=='string'? error.message: error
            throw errMsg;
          }
        }
      };
      

    const authorizeUserWithRetry = async (retries=2, delay=1000) => {
      try{
        const response = await fetch(authorize_url, {
          method: 'GET',
          headers: { 
            'Authorization': `Bearer ${AuthToken}`,
            'Content-Type': 'application/json',
            'X-App-Name': appName, 
            'X-Api-key': apiKey
          }
        });
        
        const authResult = await response.json();
        return authResult
    
      }catch(error){
        if (retries > 0) {
          setAuthRetrying(error.message + ' Retrying Authorization...')
          setAuthRetryCount(retries)
          await new Promise(resolve => setTimeout(resolve, delay));
          return authorizeUserWithRetry(retries - 1, delay);
        } else {
          const errMsg = typeof(error)!=='string'? error.message: error
          throw errMsg;
        }
    
      }   
      
    }
   
    const getData = async () => {
      setIsLoadingAll(true);

      try {
          const authResult = await authorizeUserWithRetry();
          if (authResult.status ==='success'){
            setModulePermissions(authResult.data.modulePermissions)
            const response = await fetchWithRetry(base_url_monitoring + api_path);
            const result = await response.json();
            setPageData(result);
            setRetrying(null);
          } else {
            navigate("//", { 
              state: { 
                error: `Auth error - ${authResult.message} Please login again` 
              } 
            }); // Go home but display pop up
            
            // setError(`Auth error - ${authResult.message} Please login again`)
          }
      } catch (error) {
          setError(error);
          setRetrying(null);
          setTimeout(() => {
            window.location.reload();
          }, 15000); // Automatically refresh in 15 seconds
      } finally {
          setIsLoadingAll(false);
      }

    };

    useEffect(() => {
        getData();
        const interval = setInterval(getData, data_refresh_monitoring);
        return () => {
          clearInterval(interval);
        }
    }, []);

    return {
      modulePermissions, // this is an object
      pageData, 
      isLoadingAll,
      authRetrying,
      authRetryCount,
      retrying, 
      retryCount,
      error 
    };
  } 






export const useGetDataOthers = (pathName) => {
  const navigate = useNavigate();
  const data_refresh_others = 300000; // milliseconds == 5 minutes
  const [isLoadingAll, setIsLoadingAll] = useState(false);
  const [modulePermissions, setModulePermissions] = useState({});
  const { AuthToken } = useAuth();
  const [pageData, setPageData] = useState([]);
  const [filteredData, setFilteredData] = useState([])
  const [retrying, setRetrying] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [authRetrying, setAuthRetrying] = useState(null);
  const [authRetryCount, setAuthRetryCount] = useState(0);
  const [error, setError] = useState('');

  const fetchWithRetry = async (url, retries = 2, delay = 10000) => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        };
        return response;
      } catch (error) {
        if (retries > 0) {
          setRetrying(error.message + ' Retrying...')
          setRetryCount(retries)
          await new Promise(resolve => setTimeout(resolve, delay));
          return fetchWithRetry(url, retries - 1, delay);
        } else {
          const errMsg = typeof(error)!=='string'? error.message: error
          throw errMsg;
        }
      }
    };
  
    const authorizeUserWithRetry = async (retries=2, delay=1000) => {
      try{
        const response = await fetch(authorize_url, {
          method: 'GET',
          headers: { 
            'Authorization': `Bearer ${AuthToken}`,
            'Content-Type': 'application/json',
            'X-App-Name': appName, 
            'X-Api-key': apiKey
          }
        });
        
        const authResult = await response.json();
        return authResult
    
      }catch(error){
        if (retries > 0) {
          setAuthRetrying(error.message + ' Retrying Authorization...')
          setAuthRetryCount(retries)
          await new Promise(resolve => setTimeout(resolve, delay));
          return authorizeUserWithRetry(retries - 1, delay);
        } else {
          const errMsg = typeof(error)!=='string'? error.message: error
          throw errMsg;
        }
    
      }   
      
    }  
  
  
  const getData = async (url = base_url_others + pathName) => {
      
    setIsLoadingAll(true);
      try {
          const authResult = await authorizeUserWithRetry();
          if (authResult.status ==='success'){
            setModulePermissions(authResult.data.modulePermissions);
            const response = await fetchWithRetry(url);
            const result = await response.json();
            setPageData(result);
            setFilteredData(result);
            setRetrying(null);
          }else {
            navigate("//", { 
              state: { 
                error: `Auth error - ${authResult.message} Please login again` 
              } 
            }); // Go home but display pop up
          }
          
      } catch (error) {
          setError(error);
          setRetrying(null);
          setTimeout(() => {
            window.location.reload();
          }, 15000); // Automatically refresh in 15 seconds
      } finally {
          setIsLoadingAll(false);
          
          
      }

  };

  useEffect(() => {
      
      getData();
      const interval = setInterval(getData, data_refresh_others);
      return () => {
        clearInterval(interval);
      }
  }, []);

  return { 
    modulePermissions, // this is an object
    pageData, 
    filteredData,
    setFilteredData,
    isLoadingAll,
    authRetrying,
    authRetryCount,
    retrying,
    retryCount, 
    error
  };
}