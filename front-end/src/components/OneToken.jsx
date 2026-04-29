import { useState, useEffect, useRef } from "react";
import { useAuth } from "../hooks/useAuth";
import sterlingBackground from '../assets/background_min3.jpg'
import config from '../AppConfig.js';
import { useParams } from "react-router-dom";
import { Navigate } from "react-router-dom";
import Toaster from "./toaster.jsx";

const environment = import.meta.env.VITE_ENV
const apiKey = environment==="dev"?  import.meta.env.VITE_DEV_API_KEY: import.meta.env.VITE_PROD_API_KEY
const appName = environment==="dev"?  import.meta.env.VITE_DEV_APP_NAME: import.meta.env.VITE_PROD_APP_NAME
const auth_endpoint = config['endpoints']['authentication2FA'][environment]

function OneTokenPage() {
  const { loginSessionParam } = useParams(); // this variable name must be the same mane with  what is defined in the url path
  const { user, loginSession, secondAuth } = useAuth();
  const [token, setToken] = useState("");
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorKey, setErrorKey] = useState(0);
  const [buttonSpinner, setButtonSpinner] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        setButtonSpinner(!buttonSpinner)
        const response = await fetch(auth_endpoint, {
          method: 'POST',
          headers: { 
            'Authorization': `Bearer ${loginSession}`,
            'Content-Type': 'application/json',
            'X-App-Name': appName, 
            'X-Api-key': apiKey
          },
          body: JSON.stringify({
              "email": user,
              "token": token
          })
        });
  
        if (!response.ok) {
          const data = await response.json();
          setError(data.message || 'Network error or invalid response');
          setErrorKey(prevKey => prevKey + 1); // Update the key to force re-render
          return;
        }
  
        const data = await response.json();
        if (data.status === 'success') {
          const verifiedToken = data.data?.token
          secondAuth({
            verifiedToken
          });
          } else {
            setError(data.message || 'Authentication failed. Please try again');
            setErrorKey(prevKey => prevKey + 1); // Update the key to force re-render
            //alert(data.error || 'Authentication failed. Please try again')
          }
        } catch (error) {
          setError(error.message);
          setErrorKey(prevKey => prevKey + 1); // Update the key to force re-render
        } finally {
          setButtonSpinner(false);
        }

}

    

  
  useEffect(() =>
    {
     if (isSubmitted){
        handleSubmit();

     }
            
  },
  [isSubmitted]);

  if (loginSessionParam === loginSession) {
    return (
        <div className='TokenLoginPageContainer' 
        style={{
                backgroundImage: "url('" + sterlingBackground + "')",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "top",
                backgroundSize: "cover",
                backgroundAttachment: "fixed",
            }}
        >
          <Toaster key={errorKey} title={"Error"} message={error} variant={"error"}/>
            <div className='loginCard'>
              <h1 className='welcomeText'>
                <span className="text-black font-bold">OneToken Login</span>
              </h1>
              <form onSubmit={handleSubmit}>
                <div className='passwordFieldDiv'>
                    <label className='labelFieldText' for="text">
                        TOKEN
                    </label>
                    <input className='inputBox' type="text" id="text" value={token} onChange={(e) => setToken(e.target.value)} 
                        placeholder="Input your token" required 
                    />
                </div>
                <button className={`loginButton ${buttonSpinner ? 'loading' : ''}`} type="submit" onClick={(e) => setIsSubmitted(true)} >
                  <div className="spinner"></div>
                  <span className="mx-auto">Validate</span> 
                </button>
              </form>
            </div>
        </div>
    )

  } else {
    return <Navigate to="//" />;
  }
  
};


export default OneTokenPage;