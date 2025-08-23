import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  FileText, 
  Download, 
  Calendar, 
  TrendingUp, 
  Users, 
  Activity,
  BarChart3,
  PieChart
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  type: "patient" | "appointment" | "performance" | "compliance";
  icon: any;
  lastGenerated?: string;
  frequency: "daily" | "weekly" | "monthly" | "quarterly";
}

const reportTemplates: ReportTemplate[] = [
  {
    id: "patient-summary",
    name: "Patient Summary Report",
    description: "Comprehensive overview of all patients, their conditions, and treatment progress",
    type: "patient",
    icon: Users,
    lastGenerated: "2024-01-15",
    frequency: "monthly"
  },
  {
    id: "appointment-analytics",
    name: "Appointment Analytics",
    description: "Detailed analysis of appointment attendance, cancellations, and scheduling patterns",
    type: "appointment",
    icon: Calendar,
    lastGenerated: "2024-01-16",
    frequency: "weekly"
  },
  {
    id: "treatment-outcomes",
    name: "Treatment Outcomes Report",
    description: "Evaluation of treatment effectiveness and patient recovery metrics",
    type: "performance",
    icon: TrendingUp,
    lastGenerated: "2024-01-10",
    frequency: "quarterly"
  },
  {
    id: "staff-performance",
    name: "Staff Performance Metrics",
    description: "Analysis of staff productivity, patient ratings, and workload distribution",
    type: "performance",
    icon: Activity,
    lastGenerated: "2024-01-12",
    frequency: "monthly"
  },
  {
    id: "compliance-audit",
    name: "Compliance Audit Report",
    description: "Healthcare regulation compliance status and data security metrics",
    type: "compliance",
    icon: FileText,
    frequency: "quarterly"
  }
];

const recentReports = [
  {
    id: "R001",
    name: "Weekly Appointment Summary",
    type: "Appointment Analytics",
    generatedDate: "2024-01-16",
    generatedBy: "System Admin",
    size: "2.4 MB",
    format: "PDF"
  },
  {
    id: "R002", 
    name: "Monthly Patient Overview",
    type: "Patient Summary",
    generatedDate: "2024-01-15",
    generatedBy: "Dr. Smith",
    size: "5.1 MB",
    format: "Excel"
  },
  {
    id: "R003",
    name: "Q4 Treatment Outcomes",
    type: "Performance Report",
    generatedDate: "2024-01-10",
    generatedBy: "Clinical Director",
    size: "3.8 MB",
    format: "PDF"
  }
];

export const Reports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("this-month");
  const [selectedFormat, setSelectedFormat] = useState("pdf");
  const { toast } = useToast();

  const handleGenerateReport = (reportId: string, reportName: string) => {
    toast({
      title: "Report Generation Started",
      description: `${reportName} is being generated. You'll be notified when it's ready.`,
    });
  };

  const handleDownloadReport = (reportId: string, reportName: string) => {
    toast({
      title: "Download Started",
      description: `Downloading ${reportName}...`,
    });
  };

  const getTypeColor = (type: ReportTemplate["type"]) => {
    switch (type) {
      case "patient":
        return "bg-primary/10 text-primary";
      case "appointment":
        return "bg-secondary/10 text-secondary";
      case "performance":
        return "bg-success/10 text-success";
      case "compliance":
        return "bg-warning/10 text-warning";
      default:
        return "bg-muted/10 text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Administrative Reports</h1>
        <p className="text-muted-foreground">Generate and manage healthcare system reports</p>
      </div>

      {/* Report Generation Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5" />
            <span>Report Generation</span>
          </CardTitle>
          <CardDescription>Configure and generate custom reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground mb-2 block">Time Period</label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue placeholder="Select time period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="this-week">This Week</SelectItem>
                  <SelectItem value="this-month">This Month</SelectItem>
                  <SelectItem value="last-month">Last Month</SelectItem>
                  <SelectItem value="this-quarter">This Quarter</SelectItem>
                  <SelectItem value="this-year">This Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground mb-2 block">Format</label>
              <Select value={selectedFormat} onValueChange={setSelectedFormat}>
                <SelectTrigger>
                  <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF Document</SelectItem>
                  <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                  <SelectItem value="csv">CSV File</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Templates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Available Reports</span>
            </CardTitle>
            <CardDescription>Standard report templates for healthcare management</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportTemplates.map((report) => {
                const Icon = report.icon;
                return (
                  <div key={report.id} className="flex items-start space-x-3 p-4 rounded-lg border bg-card hover:shadow-sm transition-shadow">
                    <div className={`p-2 rounded-full ${getTypeColor(report.type)}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-foreground">{report.name}</h4>
                        <Badge variant="outline" className="capitalize">
                          {report.frequency}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground">{report.description}</p>
                      
                      <div className="flex items-center justify-between">
                        {report.lastGenerated && (
                          <p className="text-xs text-muted-foreground">
                            Last generated: {new Date(report.lastGenerated).toLocaleDateString()}
                          </p>
                        )}
                        <Button 
                          size="sm"
                          onClick={() => handleGenerateReport(report.id, report.name)}
                          className="bg-primary hover:bg-primary/90"
                        >
                          Generate
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <PieChart className="h-5 w-5" />
              <span>Recent Reports</span>
            </CardTitle>
            <CardDescription>Previously generated reports available for download</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 rounded-lg border bg-card hover:shadow-sm transition-shadow">
                  <div className="flex items-center space-x-3">
                    <div className="bg-secondary/10 p-2 rounded-full">
                      <FileText className="h-4 w-4 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{report.name}</h4>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <span>{report.type}</span>
                        <span>•</span>
                        <span>{new Date(report.generatedDate).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{report.size}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Generated by {report.generatedBy}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">{report.format}</Badge>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleDownloadReport(report.id, report.name)}
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-primary">847</div>
            <p className="text-sm text-muted-foreground">Total Reports Generated</p>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-secondary">23</div>
            <p className="text-sm text-muted-foreground">Reports This Month</p>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-success">98%</div>
            <p className="text-sm text-muted-foreground">Report Accuracy</p>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-warning">2.3s</div>
            <p className="text-sm text-muted-foreground">Avg Generation Time</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};