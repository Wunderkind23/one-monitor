import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import sterlingImg from '../assets/logo_icon.png';
import config from '../AppConfig.js';
import Toaster from "./toaster.jsx";

const environment = import.meta.env.VITE_ENV
const apiKey = environment==="dev"?  import.meta.env.VITE_DEV_API_KEY: import.meta.env.VITE_PROD_API_KEY
const appName = environment==="dev"?  import.meta.env.VITE_DEV_APP_NAME: import.meta.env.VITE_PROD_APP_NAME
const auth_endpoint = config['endpoints']['authentication'][environment]

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { firstAuth, resetStore } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorKey, setErrorKey] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [buttonSpinner, setButtonSpinner] = useState(false);



  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        setButtonSpinner(!buttonSpinner)
        const response = await fetch(auth_endpoint, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'X-App-Name': appName,
            'X-Api-key': apiKey 
          },
          body: JSON.stringify({
              "username": email,
              "password": password
          })
        });
  
        if (!response.ok) {
          const data = await response.json();
          setError(data.message || 'Something went wrong. Please try again');
          setErrorKey(prevKey => prevKey + 1); // Update the key to force re-render
          return;
        }
  
        const data = await response.json();
        const respEmail = data["data"]["email"];
        const firstToken = data["data"]["token"]
        if (data.status === 'success') {
          firstAuth({ 
            respEmail,  
            firstToken
          });
        } else {
          setError(data.message || 'Authentication failed. Please try again');
          setErrorKey(prevKey => prevKey + 1); // Update the key to force re-render
        }

      } catch (error) {
        setError(error.message);
        setErrorKey(prevKey => prevKey + 1); // Update the key to force re-render
      } finally {
        setButtonSpinner(false);
      }
  }


  useEffect(() => {
    if (location.state?.error) {
      setError(location.state.error);

      // Clear the state after displaying it
      navigate(location.pathname + '/', { replace: true, state: null });
      // also clear local storage
      resetStore()
    }
  }, [location, navigate]);

  
  useEffect(() =>
    {
     if (isSubmitted){
        handleSubmit();
     }    
  }, [isSubmitted]);

  return (
    <div className='loginPageContainer'>
      <Toaster key={errorKey} title={"Error"} message={error} variant={"error"}/>
        <div className='loginCard'>
          <div className='logoImgDiv'>
            <img className='logoImg' src={sterlingImg} alt="Sterling Logo" />
          </div>
          <h1 className='welcomeText'>
            <span className="text-red-500">One</span><span className="text-black">Monitor</span>
          </h1>
          <form onSubmit={handleSubmit}>
              <div className='emailFieldDiv'>
                  <label className='labelFieldText' htmlFor="email">
                      Email/Username
                  </label>
                  <input className='inputBox' type="text" id="email" value={email} onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com or username" required 
                  />
              </div>
              <div className='passwordFieldDiv'>
                  <label className='labelFieldText' htmlFor="password">
                      Password
                  </label>
                  <div className="relative flex flex-row items-center">
                    <input className='inputBox' type={showPassword? "text":"password"} id="password" value={password} onChange={(e) => setPassword(e.target.value)} 
                        placeholder="Enter your password" required 
                    />
                    <svg
                      onClick={(e) => setShowPassword(!showPassword)}
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ cursor: 'pointer', position: "absolute", right: "10px"}}
                    >
                      {showPassword ? 
                        (
                          <>
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                          </>
                        ) : 
                        (
                          <path d="M17.94 17.94A10.94 10.94 0 0 1 12 21C5.373 21 1 12 1 12a21.35 21.35 0 0 1 3.06-5.94M12 3c6.627 0 11 9 11 9a21.35 21.35 0 0 1-3.06 5.94M9.88 9.88A3 3 0 0 1 14.12 14.12M1 1l22 22"></path>
                        )
                      }
                    </svg>
                  </div>
                  
              </div>
              <button className={`loginButton ${buttonSpinner? 'loading' : ''}`} type="submit" onClick={(e) => setIsSubmitted(true)} >
                <div className="spinner"></div>
                <span className="mx-auto">Login</span> 
              </button>
          </form>
        </div>
    </div>
  );
};


export default LoginPage;