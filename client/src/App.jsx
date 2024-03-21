import './App.css'
import "bootstrap/dist/css/bootstrap.min.css"
import LoginButton from './components/Login'
import Intermediate from './Intermediate'
import { useDispatch } from 'react-redux'
import { setCode } from './redux/serverStateSlice'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

const code = new URLSearchParams(window.location.search).get('code')

/** TODO: 
 * Handle case where user can't select more than five from any category ✅
 * Maintain state of checkmark button ✅
 * Create genre page
 * Making final API call to get recommended songs
 * */


function App() {
  console.log("-----------APP")
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get('code');
    if (code) {
      dispatch(setCode(code));
      navigate("/intermediate");
    } else {
      navigate("/instructions");
    }
  }, [dispatch, navigate]);

  return null; // No need to render any additional JSX
}

export default App
