import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Shield, User, Lock, ArrowLeft, Building } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TourismLogin = () => {
  const [formData, setFormData] = useState({
    employeeId: "",
    password: "",
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock login validation
    if (formData.employeeId && formData.password) {
      toast({
        title: "Tourism Dept Login Successful! 🏛️",
        description: "Welcome to the Tourism Department Dashboard...",
      });
      
      // Simulate login delay then redirect
      setTimeout(() => {
        navigate("/tourism/dashboard");
      }, 1500);
    } else {
      toast({
        title: "Login Failed",
        description: "Please enter both Employee ID and password.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-20">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Building className="h-8 w-8 text-primary mr-2" />
              <h1 className="text-3xl font-bold text-foreground">Tourism Department</h1>
            </div>
            <p className="text-muted-foreground">Government Tourism Portal Access</p>
          </div>

          {/* Login Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Department Login
              </CardTitle>
              <CardDescription>
                Access tourism analytics and management dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="employeeId">Employee ID</Label>
                  <Input
                    id="employeeId"
                    value={formData.employeeId}
                    onChange={(e) => handleInputChange("employeeId", e.target.value)}
                    placeholder="Enter your Employee ID"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="password">Government Portal Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span>Remember login</span>
                  </label>
                  <Link to="#" className="text-primary hover:underline">
                    Contact IT Support
                  </Link>
                </div>

                <Button type="submit" className="w-full" size="lg" variant="default">
                  <Lock className="h-4 w-4 mr-2" />
                  Access Dashboard
                </Button>
              </form>

              <div className="mt-6 p-3 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground text-center">
                  🏛️ Government of India - Tourism Department Portal
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Back to Home */}
          <div className="text-center mt-6">
            <Link to="/">
              <Button variant="ghost">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TourismLogin;