import { useNavigate } from 'react-router-dom';

// Entry point for class registration: go to the reservation confirm page.
// ProtectedRoute there redirects to /login when the user isn't signed in.
export function useRegisterFlow() {
  const navigate = useNavigate();

  const startRegister = (classItem) => {
    navigate(`/apply/${classItem.id}`);
  };

  return { startRegister };
}
