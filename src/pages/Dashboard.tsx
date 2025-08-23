import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { PatientRecords } from "@/components/dashboard/PatientRecords";
import { MonitoringAlerts } from "@/components/dashboard/MonitoringAlerts";
import { Reports } from "@/components/dashboard/Reports";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";

type ActiveView = "overview" | "patients" | "monitoring" | "reports";

const Dashboard = () => {
  const [activeView, setActiveView] = useState<ActiveView>("overview");
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("mentcare_user");
    if (!storedUser) {
      navigate("/");
      return;
    }
    setUser(JSON.parse(storedUser));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("mentcare_user");
    navigate("/");
  };

  if (!user) return null;

  const renderActiveView = () => {
    switch (activeView) {
      case "overview":
        return <DashboardOverview />;
      case "patients":
        return <PatientRecords />;
      case "monitoring":
        return <MonitoringAlerts />;
      case "reports":
        return <Reports />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView}
        userRole={user.role}
      />
      <div className="flex-1 flex flex-col">
        <Header user={user} onLogout={handleLogout} />
        <main className="flex-1 p-6 bg-muted/20">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;