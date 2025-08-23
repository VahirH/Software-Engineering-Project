import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Calendar, AlertTriangle, TrendingUp, Heart, Activity } from "lucide-react";

export const DashboardOverview = () => {
  const stats = [
    {
      title: "Total Patients",
      value: "1,247",
      change: "+12 this month",
      changeType: "positive" as const,
      icon: Users,
      color: "bg-primary/10 text-primary"
    },
    {
      title: "Today's Appointments",
      value: "23",
      change: "8 remaining",
      changeType: "neutral" as const,
      icon: Calendar,
      color: "bg-secondary/10 text-secondary"
    },
    {
      title: "Active Alerts",
      value: "7",
      change: "3 high priority",
      changeType: "warning" as const,
      icon: AlertTriangle,
      color: "bg-warning/10 text-warning"
    },
    {
      title: "Recovery Rate",
      value: "87%",
      change: "+5% this quarter",
      changeType: "positive" as const,
      icon: TrendingUp,
      color: "bg-success/10 text-success"
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: "appointment",
      message: "Sarah Johnson completed therapy session",
      time: "2 hours ago",
      priority: "normal"
    },
    {
      id: 2,
      type: "alert",
      message: "Michael Brown missed scheduled appointment",
      time: "4 hours ago",
      priority: "high"
    },
    {
      id: 3,
      type: "update",
      message: "Treatment plan updated for Emma Davis",
      time: "6 hours ago",
      priority: "normal"
    },
    {
      id: 4,
      type: "appointment",
      message: "New patient registration: Alex Wilson",
      time: "1 day ago",
      priority: "normal"
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard Overview</h1>
        <p className="text-muted-foreground">Monitor patient care and system performance at a glance</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="relative overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-full ${stat.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge 
                    variant={
                      stat.changeType === "positive" ? "default" : 
                      stat.changeType === "warning" ? "destructive" : "secondary"
                    }
                    className="text-xs"
                  >
                    {stat.change}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Recent Activity</span>
            </CardTitle>
            <CardDescription>Latest system events and patient interactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className={`p-1 rounded-full mt-1 ${
                    activity.type === "alert" ? "bg-warning/20" :
                    activity.type === "appointment" ? "bg-primary/20" : "bg-secondary/20"
                  }`}>
                    <div className={`h-2 w-2 rounded-full ${
                      activity.type === "alert" ? "bg-warning" :
                      activity.type === "appointment" ? "bg-primary" : "bg-secondary"
                    }`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{activity.message}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                      {activity.priority === "high" && (
                        <Badge variant="destructive" className="text-xs">High Priority</Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Heart className="h-5 w-5" />
              <span>Patient Care Metrics</span>
            </CardTitle>
            <CardDescription>Key performance indicators for mental healthcare</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-success/5 border border-success/20">
                <div>
                  <p className="font-medium text-success">Average Session Rating</p>
                  <p className="text-2xl font-bold text-success">4.8/5</p>
                </div>
                <div className="text-success/60">
                  <TrendingUp className="h-8 w-8" />
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20">
                <div>
                  <p className="font-medium text-primary">Active Treatment Plans</p>
                  <p className="text-2xl font-bold text-primary">324</p>
                </div>
                <div className="text-primary/60">
                  <Users className="h-8 w-8" />
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/5 border border-secondary/20">
                <div>
                  <p className="font-medium text-secondary">Appointment Completion</p>
                  <p className="text-2xl font-bold text-secondary">92%</p>
                </div>
                <div className="text-secondary/60">
                  <Calendar className="h-8 w-8" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};