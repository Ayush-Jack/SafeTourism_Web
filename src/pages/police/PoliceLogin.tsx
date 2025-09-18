import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Shield, User, Lock, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PoliceLogin = () => {
  const [formData, setFormData] = useState({
    officerId: "",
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
    if (formData.officerId && formData.password) {
      toast({
        title: "Police Login Successful! 🚔",
        description: "Welcome to the Police Command Center...",
      });
      
      // Simulate login delay then redirect
      setTimeout(() => {
        navigate("/police/dashboard");
      }, 1500);
    } else {
      toast({
        title: "Login Failed",
        description: "Please enter both Officer ID and password.",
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
              <Shield className="h-8 w-8 text-primary mr-2" />
              <h1 className="text-3xl font-bold text-foreground">Police Login</h1>
            </div>
            <p className="text-muted-foreground">Secure access to Police Command Center</p>
          </div>

          {/* Login Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Officer Authentication
              </CardTitle>
              <CardDescription>
                Enter your police credentials to access the command dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="officerId">Officer ID / Badge Number</Label>
                  <Input
                    id="officerId"
                    value={formData.officerId}
                    onChange={(e) => handleInputChange("officerId", e.target.value)}
                    placeholder="Enter your Officer ID"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="password">Secure Password</Label>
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
                    <span>Keep me signed in</span>
                  </label>
                  <Link to="#" className="text-primary hover:underline">
                    Reset credentials?
                  </Link>
                </div>

                <Button type="submit" className="w-full" size="lg" variant="default">
                  <Lock className="h-4 w-4 mr-2" />
                  Access Command Center
                </Button>
              </form>

              <div className="mt-6 p-3 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground text-center">
                  🔒 Secure police portal - Authorized personnel only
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

export default PoliceLogin;