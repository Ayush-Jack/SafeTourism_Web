import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { 
  Users, 
  MapPin, 
  AlertTriangle, 
  TrendingUp, 
  BarChart3, 
  Download,
  Shield,
  Clock,
  Globe
} from "lucide-react";
import Navbar from "@/components/Navbar";

const TourismDashboard = () => {
  const { toast } = useToast();
  
  const handleReportDownload = (reportType: string) => {
    toast({
      title: "Report Download Started! 📊",
      description: `${reportType} is being generated and will be downloaded shortly.`,
    });
  };

  const handleZoneAlert = (zoneName: string) => {
    toast({
      title: "Alert Sent! ⚠️",
      description: `Safety alert has been sent to all tourists in ${zoneName}.`,
    });
  };

  const handleZoneEdit = (zoneName: string) => {
    toast({
      title: "Zone Management",
      description: `Opening zone management interface for ${zoneName}.`,
    });
  };

  // Mock analytics data
  const analyticsData = {
    totalTourists: 15247,
    activeTourists: 8934,
    activeAlerts: 12,
    highRiskZones: 5,
    responseTime: "2.3 min",
    safetyScore: 94
  };

  const demographics = [
    { country: "India", count: 8234, percentage: 54 },
    { country: "USA", count: 2156, percentage: 14 },
    { country: "UK", count: 1876, percentage: 12 },
    { country: "Canada", count: 1234, percentage: 8 },
    { country: "Australia", count: 987, percentage: 6 },
    { country: "Others", count: 760, percentage: 6 }
  ];

  const highRiskZones = [
    { zone: "Old City Markets", riskLevel: "High", tourists: 234, lastUpdate: "2 hours ago" },
    { zone: "Beach Area North", riskLevel: "Medium", tourists: 456, lastUpdate: "30 minutes ago" },
    { zone: "Mountain Trail 3", riskLevel: "High", tourists: 89, lastUpdate: "1 hour ago" },
    { zone: "Downtown Nightlife", riskLevel: "Medium", tourists: 567, lastUpdate: "15 minutes ago" },
    { zone: "Remote Temple Complex", riskLevel: "High", tourists: 123, lastUpdate: "4 hours ago" }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "High": return "text-danger bg-danger/10";
      case "Medium": return "text-warning bg-warning/10";
      case "Low": return "text-success bg-success/10";
      default: return "text-muted-foreground bg-muted/10";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Tourism Department Dashboard</h1>
            <p className="text-muted-foreground">Comprehensive analytics and tourist safety monitoring</p>
          </div>

          {/* Analytics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="stat-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Active Tourists</CardTitle>
                <Users className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{analyticsData.activeTourists.toLocaleString()}</div>
                <p className="text-xs text-success">+12% from last month</p>
              </CardContent>
            </Card>

            <Card className="stat-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
                <AlertTriangle className="h-4 w-4 text-warning" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{analyticsData.activeAlerts}</div>
                <p className="text-xs text-danger">+3 in last hour</p>
              </CardContent>
            </Card>

            <Card className="stat-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">High-Risk Zones</CardTitle>
                <MapPin className="h-4 w-4 text-danger" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{analyticsData.highRiskZones}</div>
                <p className="text-xs text-muted-foreground">Monitored areas</p>
              </CardContent>
            </Card>

            <Card className="stat-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
                <Clock className="h-4 w-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{analyticsData.responseTime}</div>
                <p className="text-xs text-success">-15% improvement</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Tourist Demographics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Tourist Demographics
                </CardTitle>
                <CardDescription>Visitor distribution by nationality</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {demographics.map((demo, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-primary">
                            {demo.country.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{demo.country}</p>
                          <p className="text-sm text-muted-foreground">{demo.count.toLocaleString()} tourists</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-foreground">{demo.percentage}%</div>
                        <Progress value={demo.percentage} className="w-16 h-2 mt-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Safety Heatmap Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Safety Heatmap
                </CardTitle>
                <CardDescription>Regional safety analysis and hotspots</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/30 rounded-lg h-64 flex items-center justify-center border-2 border-dashed border-border">
                  <div className="text-center">
                    <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Interactive Heatmap Placeholder</p>
                    <p className="text-sm text-muted-foreground">Regional safety data visualization</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* High-Risk Zones Management */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                High-Risk Zone Management
              </CardTitle>
              <CardDescription>Monitor and manage zones requiring special attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-2">Zone Name</th>
                      <th className="text-left py-3 px-2">Risk Level</th>
                      <th className="text-left py-3 px-2">Active Tourists</th>
                      <th className="text-left py-3 px-2">Last Update</th>
                      <th className="text-left py-3 px-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {highRiskZones.map((zone, index) => (
                      <tr key={index} className="border-b border-border/50">
                        <td className="py-3 px-2 font-medium">{zone.zone}</td>
                        <td className="py-3 px-2">
                          <Badge className={getRiskColor(zone.riskLevel)}>
                            {zone.riskLevel}
                          </Badge>
                        </td>
                        <td className="py-3 px-2">{zone.tourists}</td>
                        <td className="py-3 px-2 text-sm text-muted-foreground">{zone.lastUpdate}</td>
                        <td className="py-3 px-2">
                          <div className="flex space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleZoneEdit(zone.zone)}
                            >
                              Edit
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleZoneAlert(zone.zone)}
                            >
                              Alert
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Reports Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Download className="h-5 w-5 mr-2" />
                  Generate Reports
                </CardTitle>
                <CardDescription>Download comprehensive analytics and safety reports</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={() => handleReportDownload("Tourist Safety Report (PDF)")}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Tourist Safety Report (PDF)
                </Button>
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={() => handleReportDownload("Demographics Analysis (Excel)")}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Demographics Analysis (Excel)
                </Button>
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={() => handleReportDownload("Incident Response Log (CSV)")}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Incident Response Log (CSV)
                </Button>
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={() => handleReportDownload("Monthly Analytics Dashboard")}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Monthly Analytics Dashboard
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  System Performance
                </CardTitle>
                <CardDescription>Overall safety system metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Overall Safety Score</span>
                    <span className="font-medium">{analyticsData.safetyScore}%</span>
                  </div>
                  <Progress value={analyticsData.safetyScore} className="h-3" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 rounded-lg bg-success/10">
                    <p className="text-2xl font-bold text-success">99.2%</p>
                    <p className="text-xs text-muted-foreground">Uptime</p>
                  </div>
                  <div className="p-3 rounded-lg bg-primary/10">
                    <p className="text-2xl font-bold text-primary">24/7</p>
                    <p className="text-xs text-muted-foreground">Monitoring</p>
                  </div>
                </div>

                <div className="text-center">
                  <Button variant="hero" className="w-full">
                    View Detailed Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourismDashboard;