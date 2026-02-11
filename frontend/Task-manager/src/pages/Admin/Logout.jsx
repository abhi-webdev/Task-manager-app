import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { UserContext } from '../../context/userContext';

const Logout = () => {
  const { clearUser } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.clear();    
    clearUser();              
    navigate('/login');        
  }, []);

  return null;
};

export default Logout;