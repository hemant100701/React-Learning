import {useState,useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import {useSelector} from 'react-redux'


function Protected({children, authentication  = true}) {
  const authstatus = useSelector((state) => state.auth.status )
  const navigate = useNavigate();

  const [loader,setloader] = useState(true);

  useEffect(()=>{
    if(authentication && authstatus!==authentication)
    {
      navigate('/login');
    }
    else if(!authentication && authstatus!==authentication)
    {
      navigate('/');
    }
    setloader(false);
  },[authstatus,navigate,authentication])

  return loader? null : <>{children}</>;
}

export default Protected
