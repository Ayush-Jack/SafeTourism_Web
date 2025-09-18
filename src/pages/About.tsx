import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Users, 
  Globe, 
  Award, 
  Target, 
  Heart,
  ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  const stats = [
    { label: "Tourists Protected", value: "50,000+", icon: Users },
    { label: "Active Regions", value: "200+", icon: Globe },
    { label: "Response Time", value: "< 3 min", icon: Shield },
    { label: "Safety Score", value: "99.8%", icon: Award }
  ];

  const features = [
    {
      title: "Blockchain Security",
      description: "Immutable digital identity records secured by advanced blockchain technology",
      icon: Shield
    },
    {
      title: "AI-Powered Monitoring",
      description: "Real-time threat detection and predictive analytics for tourist safety",
      icon: Target
    },
    {
      title: "Geo-fencing Technology",
      description: "Automatic alerts when entering high-risk or restricted areas",
      icon: Globe
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">About SafeTourism</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Revolutionizing tourist safety through cutting-edge technology, ensuring every journey is secure and memorable.
            </p>
          </div>

          {/* Mission Section */}
          <Card className="mb-12">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl flex items-center justify-center">
                <Heart className="h-6 w-6 mr-2 text-primary" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
                To create a comprehensive, technology-driven ecosystem that ensures the safety and security of every tourist 
                visiting India. Through innovative solutions combining AI, blockchain, and IoT technologies, we aim to provide 
                real-time monitoring, instant emergency response, and seamless travel experiences.
              </p>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="text-center">
                  <CardContent className="pt-6">
                    <Icon className="h-8 w-8 text-primary mx-auto mb-3" />
                    <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Key Features */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center text-foreground mb-8">Key Technologies</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Icon className="h-5 w-5 mr-2 text-primary" />
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Vision & Values */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  To make India the world's safest tourist destination through technology-enabled safety infrastructure 
                  that provides peace of mind to millions of travelers.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Zero tolerance for tourist safety incidents</li>
                  <li>• 100% digital tourist registration coverage</li>
                  <li>• Sub-minute emergency response times</li>
                  <li>• Seamless integration with global travel systems</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Core Values</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Badge variant="secondary" className="mb-2">Safety First</Badge>
                    <p className="text-sm text-muted-foreground">Tourist safety is our absolute priority in every decision and innovation.</p>
                  </div>
                  <div>
                    <Badge variant="secondary" className="mb-2">Privacy Protection</Badge>
                    <p className="text-sm text-muted-foreground">Secure handling of personal data with blockchain encryption.</p>
                  </div>
                  <div>
                    <Badge variant="secondary" className="mb-2">24/7 Support</Badge>
                    <p className="text-sm text-muted-foreground">Round-the-clock monitoring and emergency response capabilities.</p>
                  </div>
                  <div>
                    <Badge variant="secondary" className="mb-2">Innovation</Badge>
                    <p className="text-sm text-muted-foreground">Continuously evolving with cutting-edge safety technologies.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Partnership */}
          <Card className="mb-8">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Government Initiative</CardTitle>
              <CardDescription>
                A collaborative effort between multiple government departments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <p className="text-muted-foreground max-w-3xl mx-auto">
                  SafeTourism is a flagship initiative of the Government of India, developed in partnership with the 
                  Ministry of Tourism, Ministry of Home Affairs, and State Police Departments. This platform represents 
                  a unified approach to tourist safety across the nation.
                </p>
                <div className="flex flex-wrap justify-center gap-4 mt-6">
                  <Badge variant="outline">Ministry of Tourism</Badge>
                  <Badge variant="outline">Ministry of Home Affairs</Badge>
                  <Badge variant="outline">State Police Departments</Badge>
                  <Badge variant="outline">NCRB</Badge>
                  <Badge variant="outline">Emergency Services</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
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

export default About;