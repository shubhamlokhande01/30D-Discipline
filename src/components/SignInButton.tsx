import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const SignInButton = () => {
  const { user, login, logout } = useAuth();

  if (user) {
    return (
      <div className="flex items-center space-x-2">
        <span className="text-sm">{user.displayName || user.email}</span>
        <Button size="sm" variant="outline" onClick={logout}>
          Logout
        </Button>
      </div>
    );
  }

  return (
    <Button size="sm" onClick={login}>
      Sign in with Google
    </Button>
  );
};

export default SignInButton;
