import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  AlertTriangle, 
  Calendar, 
  Clock, 
  TrendingDown, 
  User, 
  CheckCircle, 
  XCircle,
  Bell
} from "lucide-react";

interface Alert {
  id: string;
  type: "missed_appointment" | "deteriorating_condition" | "medication_reminder" | "follow_up";
  priority: "high" | "medium" | "low";
  patientId: string;
  patientName: string;
  message: string;
  timestamp: string;
  status: "active" | "resolved" | "acknowledged";
}

const mockAlerts: Alert[] = [
  {
    id: "A001",
    type: "missed_appointment",
    priority: "high",
    patientId: "P002",
    patientName: "Michael Brown",
    message: "Missed therapy appointment scheduled for today at 2:00 PM",
    timestamp: "2024-01-16T14:30:00",
    status: "active"
  },
  {
    id: "A002",
    type: "deteriorating_condition",
    priority: "high",
    patientId: "P003",
    patientName: "Emma Davis",
    message: "Patient reported increased anxiety levels and sleep disturbances",
    timestamp: "2024-01-16T10:15:00",
    status: "active"
  },
  {
    id: "A003",
    type: "follow_up",
    priority: "medium",
    patientId: "P001",
    patientName: "Sarah Johnson",
    message: "Follow-up required after medication adjustment last week",
    timestamp: "2024-01-16T08:00:00",
    status: "acknowledged"
  },
  {
    id: "A004",
    type: "medication_reminder",
    priority: "low",
    patientId: "P004",
    patientName: "Alex Wilson",
    message: "Medication compliance check needed - last refill was 3 weeks ago",
    timestamp: "2024-01-15T16:45:00",
    status: "active"
  }
];

const appointmentData = [
  {
    date: "Today",
    total: 23,
    completed: 15,
    missed: 3,
    upcoming: 5
  },
  {
    date: "This Week",
    total: 127,
    completed: 98,
    missed: 12,
    upcoming: 17
  },
  {
    date: "This Month",
    total: 456,
    completed: 387,
    missed: 41,
    upcoming: 28
  }
];

export const MonitoringAlerts = () => {
  const getAlertIcon = (type: Alert["type"]) => {
    switch (type) {
      case "missed_appointment":
        return <Calendar className="h-4 w-4" />;
      case "deteriorating_condition":
        return <TrendingDown className="h-4 w-4" />;
      case "medication_reminder":
        return <Clock className="h-4 w-4" />;
      case "follow_up":
        return <Bell className="h-4 w-4" />;
      default:
        return <AlertTriangle className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: Alert["priority"]) => {
    switch (priority) {
      case "high":
        return "bg-destructive text-destructive-foreground";
      case "medium":
        return "bg-warning text-warning-foreground";
      case "low":
        return "bg-secondary text-secondary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusIcon = (status: Alert["status"]) => {
    switch (status) {
      case "resolved":
        return <CheckCircle className="h-4 w-4 text-success" />;
      case "acknowledged":
        return <Clock className="h-4 w-4 text-warning" />;
      case "active":
        return <XCircle className="h-4 w-4 text-destructive" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const activeAlerts = mockAlerts.filter(alert => alert.status === "active");
  const highPriorityAlerts = activeAlerts.filter(alert => alert.priority === "high");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Monitoring & Alerts</h1>
        <p className="text-muted-foreground">Track appointments, patient conditions, and system notifications</p>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-destructive/20 bg-destructive/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{highPriorityAlerts.length}</div>
            <p className="text-xs text-muted-foreground">Require immediate attention</p>
          </CardContent>
        </Card>

        <Card className="border-warning/20 bg-warning/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <Bell className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{activeAlerts.length}</div>
            <p className="text-xs text-muted-foreground">Total unresolved alerts</p>
          </CardContent>
        </Card>

        <Card className="border-success/20 bg-success/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">12</div>
            <p className="text-xs text-muted-foreground">Successfully addressed</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Active Alerts</span>
            </CardTitle>
            <CardDescription>Critical notifications requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockAlerts.map((alert) => (
                <div 
                  key={alert.id} 
                  className="flex items-start space-x-3 p-4 rounded-lg border bg-card hover:shadow-sm transition-shadow"
                >
                  <div className={`p-2 rounded-full ${getPriorityColor(alert.priority)}`}>
                    {getAlertIcon(alert.type)}
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Badge className={getPriorityColor(alert.priority)} variant="default">
                          {alert.priority.toUpperCase()}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {alert.patientName} ({alert.patientId})
                        </span>
                      </div>
                      {getStatusIcon(alert.status)}
                    </div>
                    
                    <p className="text-sm text-foreground">{alert.message}</p>
                    
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">
                        {new Date(alert.timestamp).toLocaleString()}
                      </p>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          Acknowledge
                        </Button>
                        <Button variant="default" size="sm">
                          Resolve
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Appointment Monitoring */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Appointment Monitoring</span>
            </CardTitle>
            <CardDescription>Track appointment attendance and patterns</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {appointmentData.map((period) => (
                <div key={period.date} className="space-y-3">
                  <h4 className="font-medium text-foreground">{period.date}</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-success/10 border border-success/20">
                      <div>
                        <p className="text-sm font-medium text-success">Completed</p>
                        <p className="text-lg font-bold text-success">{period.completed}</p>
                      </div>
                      <CheckCircle className="h-5 w-5 text-success" />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                      <div>
                        <p className="text-sm font-medium text-destructive">Missed</p>
                        <p className="text-lg font-bold text-destructive">{period.missed}</p>
                      </div>
                      <XCircle className="h-5 w-5 text-destructive" />
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Total: {period.total}</span>
                    <span>Upcoming: {period.upcoming}</span>
                  </div>
                  
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-success h-2 rounded-full" 
                      style={{ width: `${(period.completed / period.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};