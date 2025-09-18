import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Shield, 
  MapPin, 
  AlertTriangle, 
  UserCheck, 
  Smartphone 
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Shield,
      title: "Digital Tourist ID",
      description: "Blockchain-secured digital identity with QR code for instant verification and enhanced security.",
      color: "text-primary"
    },
    {
      icon: MapPin,
      title: "Geo-fencing Alerts",
      description: "Real-time location monitoring with automatic alerts when entering high-risk zones.",
      color: "text-warning"
    },
    {
      icon: AlertTriangle,
      title: "Panic Button (SOS)",
      description: "One-touch emergency alert system with GPS coordinates sent to nearest authorities.",
      color: "text-danger"
    },
    {
      icon: UserCheck,
      title: "Police Dashboard",
      description: "Comprehensive monitoring system for law enforcement with real-time incident tracking.",
      color: "text-success"
    },
    {
      icon: Smartphone,
      title: "IoT Smart Bands",
      description: "Wearable devices with health monitoring, GPS tracking, and emergency communication.",
      color: "text-primary-light"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Advanced Safety Features
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Cutting-edge technology solutions designed to ensure tourist safety and provide rapid emergency response.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="stat-card group hover:shadow-lg transition-all duration-300 border-border/50 bg-card/80 backdrop-blur-sm"
              >
                <CardHeader className="text-center pb-4">
                  <div className={`inline-flex p-4 rounded-full bg-primary/10 mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`h-8 w-8 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground text-center leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Info Section */}
        <div className="mt-16 text-center">
          <div className="bg-card rounded-lg p-8 shadow-sm border border-border/50">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Integrated Safety Ecosystem
            </h3>
            <p className="text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Our comprehensive platform integrates artificial intelligence, blockchain technology, and IoT devices 
              to create a unified safety net for tourists. Real-time data processing, predictive analytics, and 
              automated response systems work together to prevent incidents and ensure rapid emergency assistance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;