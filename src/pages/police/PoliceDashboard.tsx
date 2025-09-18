import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  MapPin, 
  AlertTriangle, 
  Search, 
  Phone, 
  Clock, 
  User,
  FileText,
  Shield,
  Navigation
} from "lucide-react";
import Navbar from "@/components/Navbar";

const PoliceDashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [efirForm, setEfirForm] = useState({
    touristId: "",
    location: "",
    dateTime: "",
    notes: ""
  });
  const { toast } = useToast();

  // Mock data
  const liveAlerts = [
    {
      id: "SOS-2025-001",
      type: "SOS",
      touristName: "Ayush",
      touristId: "TST-2025-002134",
      location: "Marine Drive, Mumbai",
      coordinates: "19.0760° N, 72.8777° E",
      time: "2 minutes ago",
      status: "Active",
      priority: "High"
    },
    {
      id: "GEO-2025-015",
      type: "Geo-fence",
      touristName: "vishal",
      touristId: "TST-2025-001987",
      location: "Restricted Zone - Colaba",
      coordinates: "18.9067° N, 72.8147° E",
      time: "15 minutes ago",
      status: "Monitoring",
      priority: "Medium"
    },
    {
      id: "SOS-2025-002",
      type: "SOS",
      touristName: "ayush",
      touristId: "TST-2025-003456",
      location: "Gateway of India",
      coordinates: "18.9220° N, 72.8347° E",
      time: "45 minutes ago",
      status: "Resolved",
      priority: "High"
    }
  ];

  const touristList = [
    {
      id: "TST-2025-001234",
      name: "vishal",
      nationality: "American",
      lastLocation: "Taj Hotel, Mumbai",
      lastSeen: "30 minutes ago",
      status: "Safe",
      phone: "+1-555-0123"
    },
    {
      id: "TST-2025-002134",
      name: "gaurav",
      nationality: "British",
      lastLocation: "Marine Drive",
      lastSeen: "2 minutes ago",
      status: "SOS Active",
      phone: "+44-7123-456789"
    },
    {
      id: "TST-2025-001987",
      name: "arunesh",
      nationality: "Canadian",
      lastLocation: "Colaba Area",
      lastSeen: "15 minutes ago",
      status: "Warning",
      phone: "+1-604-555-0198"
    },
    {
      id: "TST-2025-003456",
      name: "ayush",
      nationality: "Australian",
      lastLocation: "Gateway of India",
      lastSeen: "45 minutes ago",
      status: "Safe",
      phone: "+61-2-9876-5432"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Safe": return "text-success bg-success/10";
      case "SOS Active": return "text-danger bg-danger/10";
      case "Warning": return "text-warning bg-warning/10";
      case "Resolved": return "text-success bg-success/10";
      case "Active": return "text-danger bg-danger/10";
      case "Monitoring": return "text-warning bg-warning/10";
      default: return "text-muted-foreground bg-muted/10";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "text-danger";
      case "Medium": return "text-warning";
      case "Low": return "text-success";
      default: return "text-muted-foreground";
    }
  };

  const handleEfirSubmit = () => {
    if (efirForm.touristId && efirForm.location && efirForm.notes) {
      toast({
        title: "E-FIR Submitted Successfully! 📋",
        description: `FIR registered for Tourist ID: ${efirForm.touristId}. Reference number: FIR-${Date.now()}`,
      });
      setEfirForm({ touristId: "", location: "", dateTime: "", notes: "" });
    } else {
      toast({
        title: "Incomplete Form",
        description: "Please fill in all required fields before submitting.",
        variant: "destructive",
      });
    }
  };

  const handleSearch = () => {
    if (searchTerm.trim()) {
      toast({
        title: "Search Initiated 🔍",
        description: `Searching for: "${searchTerm}". Results will appear below.`,
      });
    } else {
      toast({
        title: "Enter Search Term",
        description: "Please enter a name, ID, or passport number to search.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Police Command Center</h1>
            <p className="text-muted-foreground">Real-time tourist safety monitoring and incident response</p>
          </div>

          {/* Live Map Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                Live Tourist Location Map
              </CardTitle>
              <CardDescription>Real-time tracking of registered tourists in your jurisdiction</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/30 rounded-lg h-64 flex items-center justify-center border-2 border-dashed border-border">
                <div className="text-center">
                  <Navigation className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Interactive Map Placeholder</p>
                  <p className="text-sm text-muted-foreground">Google Maps integration with live tourist markers</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Active Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-danger" />
                  Active Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-80 overflow-y-auto">
                  {liveAlerts.map((alert) => (
                    <div key={alert.id} className="p-4 rounded-lg border border-border bg-card/50">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <Badge variant="outline" className={getPriorityColor(alert.priority)}>
                              {alert.type}
                            </Badge>
                            <Badge className={getStatusColor(alert.status)}>
                              {alert.status}
                            </Badge>
                          </div>
                          <p className="font-semibold text-foreground">{alert.touristName}</p>
                          <p className="text-sm text-muted-foreground">ID: {alert.touristId}</p>
                        </div>
                        <span className="text-xs text-muted-foreground flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {alert.time}
                        </span>
                      </div>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-2" />
                          {alert.location}
                        </div>
                        <div className="text-xs text-muted-foreground ml-6">
                          {alert.coordinates}
                        </div>
                      </div>
                      <div className="flex space-x-2 mt-3">
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4 mr-1" />
                          Call
                        </Button>
                        <Button size="sm" variant="outline">
                          <Navigation className="h-4 w-4 mr-1" />
                          Navigate
                        </Button>
                        {alert.status === "Active" && (
                          <Button size="sm" variant="success">
                            Respond
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tourist Search & E-FIR */}
            <div className="space-y-6">
              {/* Tourist Search */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Search className="h-5 w-5 mr-2" />
                    Tourist Search
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="search">Search by Name, ID, or Passport</Label>
                      <div className="flex space-x-2">
                        <Input
                          id="search"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          placeholder="Enter tourist details..."
                        />
                        <Button onClick={handleSearch}>
                          <Search className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* E-FIR Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="h-5 w-5 mr-2" />
                    Quick E-FIR
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="touristId">Tourist ID</Label>
                      <Input
                        id="touristId"
                        value={efirForm.touristId}
                        onChange={(e) => setEfirForm(prev => ({ ...prev, touristId: e.target.value }))}
                        placeholder="TST-2025-XXXXXX"
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Last Seen Location</Label>
                      <Input
                        id="location"
                        value={efirForm.location}
                        onChange={(e) => setEfirForm(prev => ({ ...prev, location: e.target.value }))}
                        placeholder="Enter location"
                      />
                    </div>
                    <div>
                      <Label htmlFor="dateTime">Date & Time</Label>
                      <Input
                        id="dateTime"
                        type="datetime-local"
                        value={efirForm.dateTime}
                        onChange={(e) => setEfirForm(prev => ({ ...prev, dateTime: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="notes">Incident Notes</Label>
                      <Textarea
                        id="notes"
                        value={efirForm.notes}
                        onChange={(e) => setEfirForm(prev => ({ ...prev, notes: e.target.value }))}
                        placeholder="Describe the incident..."
                        rows={3}
                      />
                    </div>
                    <Button onClick={handleEfirSubmit} className="w-full">
                      Submit E-FIR
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Tourist List Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Registered Tourists
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-2">Tourist ID</th>
                      <th className="text-left py-3 px-2">Name</th>
                      <th className="text-left py-3 px-2">Nationality</th>
                      <th className="text-left py-3 px-2">Last Location</th>
                      <th className="text-left py-3 px-2">Last Seen</th>
                      <th className="text-left py-3 px-2">Status</th>
                      <th className="text-left py-3 px-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {touristList.map((tourist) => (
                      <tr key={tourist.id} className="border-b border-border/50">
                        <td className="py-3 px-2 font-mono text-sm">{tourist.id}</td>
                        <td className="py-3 px-2 font-medium">{tourist.name}</td>
                        <td className="py-3 px-2">{tourist.nationality}</td>
                        <td className="py-3 px-2 text-sm text-muted-foreground">{tourist.lastLocation}</td>
                        <td className="py-3 px-2 text-sm text-muted-foreground">{tourist.lastSeen}</td>
                        <td className="py-3 px-2">
                          <Badge className={getStatusColor(tourist.status)}>
                            {tourist.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-2">
                          <div className="flex space-x-1">
                            <Button size="sm" variant="outline">
                              <Phone className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <MapPin className="h-3 w-3" />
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
        </div>
      </div>
    </div>
  );
};

export default PoliceDashboard;