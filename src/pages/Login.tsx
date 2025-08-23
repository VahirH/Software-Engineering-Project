import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Stethoscope } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [userType, setUserType] = useState<"staff" | "admin">("staff");
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock authentication
    if (credentials.username && credentials.password) {
      localStorage.setItem("mentcare_user", JSON.stringify({ 
        username: credentials.username, 
        role: userType,
        loginTime: new Date().toISOString()
      }));
      
      toast({
        title: "Login Successful",
        description: `Welcome back, ${credentials.username}!`,
      });
      
      navigate("/dashboard");
    } else {
      toast({
        title: "Login Failed", 
        description: "Please enter both username and password.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="bg-primary/10 p-3 rounded-full">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <Stethoscope className="h-6 w-6 text-secondary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">MentCare</h1>
          <p className="text-muted-foreground mt-2">Patient Information System</p>
        </div>

        <Card className="shadow-lg border-0 bg-card/80 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle>Staff Login</CardTitle>
            <CardDescription>
              Access the patient management system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={credentials.username}
                  onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
                  className="bg-background/50"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={credentials.password}
                  onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                  className="bg-background/50"
                />
              </div>

              <div className="space-y-2">
                <Label>Role</Label>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="userType"
                      value="staff"
                      checked={userType === "staff"}
                      onChange={(e) => setUserType(e.target.value as "staff" | "admin")}
                      className="text-primary"
                    />
                    <span className="text-sm">Clinical Staff</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="userType"
                      value="admin"
                      checked={userType === "admin"}
                      onChange={(e) => setUserType(e.target.value as "staff" | "admin")}
                      className="text-primary"
                    />
                    <span className="text-sm">Administrator</span>
                  </label>
                </div>
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                Sign In
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="text-center text-sm text-muted-foreground">
          <p>Demo credentials: Any username/password combination</p>
          <Button 
            variant="link" 
            onClick={() => navigate("/chatbot")}
            className="text-secondary hover:text-secondary/80"
          >
            Patient Support Chat →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Login;