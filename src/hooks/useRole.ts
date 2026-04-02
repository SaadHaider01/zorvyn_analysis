import { useAppContext } from '../context/AppContext';

export const useRole = () => {
  const { role, setRole } = useAppContext();
  const isAdmin = role === 'Admin';
  
  return { role, isAdmin, setRole };
};
