import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Shield, 
  MapPin, 
  Calendar, 
  Phone, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  QrCode,
  User,
  Hotel
} from "lucide-react";
import Navbar from "@/components/Navbar";

const TouristDashboard = () => {
  const [safetyScore] = useState(85); // Mock safety score
  const { toast } = useToast();

  const handleSOSClick = () => {
    toast({
      title: "🚨 SOS Alert Sent!",
      description: "Emergency alert has been sent to authorities and your emergency contact. Help is on the way!",
      variant: "destructive",
    });
  };

  // Mock data
  const touristData = {
    name: "Vishal",
    digitalId: "TST-2025-001234",
    nationality: "American",
    phone: "+1 555-0123",
    email: "vishal@email.com",
    arrivalDate: "2025-01-15",
    departureDate: "2025-01-25",
    destinations: ["Mumbai", "Goa", "Kerala"],
    hotel: "Grand Hyatt Mumbai",
    emergencyContact: "+1 555-9876"
  };

  const alerts = [
    {
      id: 1,
      type: "warning",
      title: "Weather Alert",
      message: "Heavy rainfall expected in Goa region tomorrow",
      time: "2 hours ago",
      icon: AlertTriangle
    },
    {
      id: 2,
      type: "info",
      title: "Safety Tip",
      message: "Always carry your digital ID when visiting tourist spots",
      time: "1 day ago",
      icon: CheckCircle
    },
    {
      id: 3,
      type: "warning",
      title: "Geo-fence Alert",
      message: "You're approaching a restricted area near Marine Drive",
      time: "3 days ago",
      icon: MapPin
    }
  ];

  const travelHistory = [
    {
      date: "2024-12-15",
      location: "Rajasthan",
      status: "Completed",
      alerts: 0
    },
    {
      date: "2024-10-20",
      location: "Kerala",
      status: "Completed",
      alerts: 2
    },
    {
      date: "2024-08-10",
      location: "Himachal Pradesh",
      status: "Completed",
      alerts: 1
    }
  ];

  const getSafetyColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-danger";
  };

  const getSafetyText = (score: number) => {
    if (score >= 80) return "Safe";
    if (score >= 60) return "Caution";
    return "High Risk";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Tourist Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {touristData.name}</p>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Profile Card */}
            <Card>
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-lg">{touristData.name}</CardTitle>
                <CardDescription>Digital Tourist ID</CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-3">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <QrCode className="h-16 w-16 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm font-mono text-muted-foreground">{touristData.digitalId}</p>
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <div>📱 {touristData.phone}</div>
                  <div>🌍 {touristData.nationality}</div>
                </div>
              </CardContent>
            </Card>

            {/* Trip Itinerary Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Current Trip
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Arrival</span>
                    <span className="font-medium">{touristData.arrivalDate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Departure</span>
                    <span className="font-medium">{touristData.departureDate}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Destinations:</p>
                  <div className="flex flex-wrap gap-1">
                    {touristData.destinations.map((dest, index) => (
                      <Badge key={index} variant="secondary">
                        {dest}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Hotel className="h-4 w-4 mr-2" />
                  {touristData.hotel}
                </div>
              </CardContent>
            </Card>

            {/* Safety Score Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  Safety Score
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className={`text-3xl font-bold ${getSafetyColor(safetyScore)} mb-2`}>
                    {safetyScore}%
                  </div>
                  <div className={`text-sm font-medium ${getSafetyColor(safetyScore)}`}>
                    {getSafetyText(safetyScore)}
                  </div>
                </div>
                <Progress value={safetyScore} className="h-2" />
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Location Safety</span>
                    <span className="text-success">Good</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Emergency Contacts</span>
                    <span className="text-success">Verified</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Documentation</span>
                    <span className="text-warning">Partial</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* SOS Button */}
          <div className="mb-8 text-center">
            <Button 
              size="lg" 
              variant="sos" 
              className="w-64 h-16 text-xl font-bold"
              onClick={handleSOSClick}
            >
              🚨 EMERGENCY SOS
            </Button>
            <p className="text-xs text-muted-foreground mt-2">
              Click to send emergency alert to authorities
            </p>
          </div>

          {/* Lower Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Alerts Panel */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Recent Alerts & Safety Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {alerts.map((alert) => {
                    const Icon = alert.icon;
                    return (
                      <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/50">
                        <Icon className={`h-5 w-5 mt-0.5 ${
                          alert.type === 'warning' ? 'text-warning' : 'text-primary'
                        }`} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-foreground">
                              {alert.title}
                            </p>
                            <span className="text-xs text-muted-foreground flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              {alert.time}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {alert.message}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Travel History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Travel History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {travelHistory.map((trip, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium text-foreground">{trip.location}</p>
                        <p className="text-sm text-muted-foreground">{trip.date}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary">{trip.status}</Badge>
                        <p className="text-xs text-muted-foreground mt-1">
                          {trip.alerts} alerts
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <Button variant="outline" className="w-full">
                    View All Trips
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Emergency Contacts */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Phone className="h-5 w-5 mr-2" />
                Emergency Contacts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-3 rounded-lg bg-danger/10">
                  <p className="font-semibold text-danger">Police</p>
                  <p className="text-lg font-bold">100</p>
                </div>
                <div className="p-3 rounded-lg bg-warning/10">
                  <p className="font-semibold text-warning">Ambulance</p>
                  <p className="text-lg font-bold">108</p>
                </div>
                <div className="p-3 rounded-lg bg-primary/10">
                  <p className="font-semibold text-primary">Tourism Help</p>
                  <p className="text-lg font-bold">1363</p>
                </div>
                <div className="p-3 rounded-lg bg-success/10">
                  <p className="font-semibold text-success">My Emergency</p>
                  <p className="text-sm font-bold">{touristData.emergencyContact}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TouristDashboard;