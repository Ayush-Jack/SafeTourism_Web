import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  MapPin, 
  Smartphone, 
  Users, 
  Eye,
  QrCode,
  AlertTriangle,
  Clock,
  ArrowLeft,
  CheckCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Features = () => {
  const mainFeatures = [
    {
      title: "Digital Tourist ID",
      description: "Blockchain-secured digital identity with QR code for instant verification",
      icon: QrCode,
      benefits: [
        "Instant identity verification",
        "Blockchain security",
        "Emergency contact access",
        "Travel itinerary tracking"
      ],
      color: "text-primary"
    },
    {
      title: "Geo-fencing Alerts",
      description: "Automatic notifications when entering high-risk or restricted areas",
      icon: MapPin,
      benefits: [
        "Real-time location monitoring",
        "Risk zone alerts",
        "Safe route suggestions",
        "Location-based safety tips"
      ],
      color: "text-warning"
    },
    {
      title: "SOS Emergency Button",
      description: "One-touch emergency alert system with GPS coordinates",
      icon: Smartphone,
      benefits: [
        "Instant emergency alerts",
        "GPS location sharing",
        "Multi-channel notifications",
        "Emergency contact alerts"
      ],
      color: "text-danger"
    },
    {
      title: "Police Dashboard",
      description: "Real-time monitoring and incident response for law enforcement",
      icon: Shield,
      benefits: [
        "Live tourist tracking",
        "Incident management",
        "E-FIR generation",
        "Resource allocation"
      ],
      color: "text-success"
    },
    {
      title: "IoT Smart Bands",
      description: "Wearable devices for continuous health and safety monitoring",
      icon: Eye,
      benefits: [
        "Health monitoring",
        "Fall detection",
        "Panic button",
        "Location tracking"
      ],
      color: "text-primary"
    },
    {
      title: "24/7 Monitoring",
      description: "Round-the-clock safety monitoring and emergency response",
      icon: Clock,
      benefits: [
        "Continuous monitoring",
        "Instant response",
        "Multi-agency coordination",
        "Predictive analytics"
      ],
      color: "text-success"
    }
  ];

  const technicalFeatures = [
    {
      title: "AI-Powered Threat Detection",
      description: "Machine learning algorithms analyze patterns to predict and prevent incidents"
    },
    {
      title: "Blockchain Security",
      description: "Immutable records ensure data integrity and prevent tampering"
    },
    {
      title: "Multi-language Support",
      description: "Available in English, Hindi, and major regional languages"
    },
    {
      title: "Offline Capabilities",
      description: "Core safety features work even without internet connectivity"
    },
    {
      title: "Integration APIs",
      description: "Seamless integration with existing tourism and security systems"
    },
    {
      title: "Real-time Analytics",
      description: "Live dashboards for tourism departments and law enforcement"
    }
  ];

  const safetyStats = [
    { metric: "Response Time", value: "< 3 minutes", description: "Average emergency response time" },
    { metric: "Coverage", value: "200+ regions", description: "Active monitoring areas" },
    { metric: "Success Rate", value: "99.8%", description: "Successful incident resolution" },
    { metric: "Users Protected", value: "50,000+", description: "Registered tourists" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Platform Features</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive safety features powered by cutting-edge technology to ensure tourist security and peace of mind.
            </p>
          </div>

          {/* Safety Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {safetyStats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="font-semibold text-foreground mb-1">{stat.metric}</div>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Features */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center text-foreground mb-8">Core Safety Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mainFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Icon className={`h-6 w-6 mr-3 ${feature.color}`} />
                        {feature.title}
                      </CardTitle>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {feature.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-center text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-success mr-2 flex-shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Technical Features */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center text-foreground mb-8">Technical Capabilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {technicalFeatures.map((feature, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* How It Works */}
          <Card className="mb-12">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">How SafeTourism Works</CardTitle>
              <CardDescription>Simple steps to ensure your safety during travel</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Register</h3>
                  <p className="text-sm text-muted-foreground">Complete your tourist registration with travel details</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Get Digital ID</h3>
                  <p className="text-sm text-muted-foreground">Receive your blockchain-secured digital tourist ID</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Travel Safely</h3>
                  <p className="text-sm text-muted-foreground">Enjoy real-time monitoring and safety alerts</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold">4</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Emergency Support</h3>
                  <p className="text-sm text-muted-foreground">Instant help with one-touch SOS alerts</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Roles */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center text-foreground mb-8">Platform Access Levels</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2 text-primary" />
                    Tourists
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Digital ID registration</li>
                    <li>• Safety dashboard</li>
                    <li>• SOS emergency alerts</li>
                    <li>• Travel itinerary management</li>
                    <li>• Real-time safety notifications</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-success" />
                    Police Department
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Live tourist tracking</li>
                    <li>• Emergency alert management</li>
                    <li>• E-FIR generation</li>
                    <li>• Incident response coordination</li>
                    <li>• Tourist search and verification</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Eye className="h-5 w-5 mr-2 text-warning" />
                    Tourism Department
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Comprehensive analytics</li>
                    <li>• Risk zone management</li>
                    <li>• Safety reports generation</li>
                    <li>• Tourist demographics</li>
                    <li>• System performance monitoring</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <Card className="text-center">
            <CardContent className="pt-6">
              <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Travel Safely?</h3>
              <p className="text-muted-foreground mb-6">
                Join thousands of tourists who trust SafeTourism for their security and peace of mind.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/tourist/register">
                  <Button size="lg" className="w-full sm:w-auto">
                    Register as Tourist
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    Learn More
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Back Button */}
          <div className="text-center mt-8">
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

export default Features;