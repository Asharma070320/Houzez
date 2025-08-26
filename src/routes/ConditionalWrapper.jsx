import { useAuth } from "../contexts/AuthContext";
import CompaniesContext from "../contexts/CompaniesContext";

export const ConditionalWrapper = ({ children }) => {
  const { user } = useAuth();

  if (user?.role === "clientadmin") {
    return <>{children}</>; // no CompaniesContext
  }

  return <CompaniesContext>{children}</CompaniesContext>;
};
