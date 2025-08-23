import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogOut, User, Clock } from "lucide-react";

interface HeaderProps {
  user: {
    username: string;
    role: "staff" | "admin";
    loginTime: string;
  };
  onLogout: () => void;
}

export const Header = ({ user, onLogout }: HeaderProps) => {
  const formatLoginTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <header className="bg-card border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">
            Welcome back, {user.username}
          </h2>
          <p className="text-sm text-muted-foreground">
            Managing patient care with precision and compassion
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <Badge 
              variant={user.role === "admin" ? "default" : "secondary"}
              className="capitalize"
            >
              {user.role === "admin" ? "Administrator" : "Clinical Staff"}
            </Badge>
            
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Logged in at {formatLoginTime(user.loginTime)}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <User className="h-4 w-4 mr-2" />
              Profile
            </Button>
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onLogout}
              className="text-destructive hover:text-destructive"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};