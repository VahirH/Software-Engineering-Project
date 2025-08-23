import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  Heart, 
  Users, 
  AlertTriangle, 
  FileText, 
  BarChart3,
  Stethoscope 
} from "lucide-react";

interface SidebarProps {
  activeView: string;
  setActiveView: (view: "overview" | "patients" | "monitoring" | "reports") => void;
  userRole: "staff" | "admin";
}

export const Sidebar = ({ activeView, setActiveView, userRole }: SidebarProps) => {
  const menuItems = [
    {
      id: "overview",
      label: "Overview",
      icon: BarChart3,
      description: "Dashboard summary"
    },
    {
      id: "patients",
      label: "Patient Records",
      icon: Users,
      description: "Manage patient information"
    },
    {
      id: "monitoring",
      label: "Monitoring & Alerts",
      icon: AlertTriangle,
      description: "Track appointments and flags"
    },
    {
      id: "reports",
      label: "Reports",
      icon: FileText,
      description: "Generate administrative reports",
      adminOnly: true
    }
  ];

  const filteredMenuItems = menuItems.filter(item => 
    !item.adminOnly || userRole === "admin"
  );

  return (
    <div className="w-64 bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Heart className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">MentCare</h1>
            <p className="text-xs text-muted-foreground">Patient Information System</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {filteredMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={cn(
                "w-full justify-start p-3 h-auto",
                isActive && "bg-primary text-primary-foreground shadow-sm"
              )}
              onClick={() => setActiveView(item.id as any)}
            >
              <div className="flex items-center space-x-3 w-full">
                <Icon className="h-5 w-5 flex-shrink-0" />
                <div className="text-left flex-1">
                  <div className="font-medium text-sm">{item.label}</div>
                  <div className={cn(
                    "text-xs",
                    isActive ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}>
                    {item.description}
                  </div>
                </div>
              </div>
            </Button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Stethoscope className="h-4 w-4" />
          <span>Mental Healthcare System</span>
        </div>
      </div>
    </div>
  );
};