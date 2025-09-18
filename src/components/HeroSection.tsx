import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, MapPin, Smartphone, Plane, Landmark, Sun } from "lucide-react";


const HeroSection = () => {
  return (
    <section className="relative pt-24 pb-24 overflow-hidden bg-gradient-to-br from-blue-400 via-white to-red-200">
      {/* Scenic Background Image */}
      <img
        src="/public/placeholder.svg"
        alt="Scenic tourism background"
        className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
      />

      {/* Animated Sun and Plane */}
      <Sun className="absolute top-10 left-10 w-16 h-16 text-yellow-400 animate-bounce" />
      <Plane className="absolute top-32 right-20 w-20 h-20 text-blue-600 animate-float" />

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center">
          {/* Personalized Welcome */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-blue-900 mb-6 leading-tight drop-shadow-lg">
            Welcome to SafeTourism India
          </h1>
          <p className="text-2xl md:text-3xl text-blue-800 mb-8 max-w-3xl mx-auto font-medium">
            Explore, Experience, and Stay Protected with Smart Monitoring & Rapid Response
          </p>

          {/* Travel Feature Cards */}
          <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
            <div className="flex flex-col items-center bg-white/80 rounded-xl shadow-lg p-6 w-40 hover:scale-105 transition">
              <Shield className="h-8 w-8 text-blue-600 mb-2" />
              <span className="font-semibold text-blue-900">Digital ID</span>
            </div>
            <div className="flex flex-col items-center bg-white/80 rounded-xl shadow-lg p-6 w-40 hover:scale-105 transition">
              <MapPin className="h-8 w-8 text-red-500 mb-2" />
              <span className="font-semibold text-blue-900">Geo-fencing Alerts</span>
            </div>
            <div className="flex flex-col items-center bg-white/80 rounded-xl shadow-lg p-6 w-40 hover:scale-105 transition">
              <Smartphone className="h-8 w-8 text-green-500 mb-2" />
              <span className="font-semibold text-blue-900">SOS Button</span>
            </div>
            <div className="flex flex-col items-center bg-white/80 rounded-xl shadow-lg p-6 w-40 hover:scale-105 transition">
              <Landmark className="h-8 w-8 text-yellow-600 mb-2" />
              <span className="font-semibold text-blue-900">Tourist Destinations</span>
            </div>
            <div className="flex flex-col items-center bg-white/80 rounded-xl shadow-lg p-6 w-40 hover:scale-105 transition">
              <Plane className="h-8 w-8 text-blue-400 mb-2" />
              <span className="font-semibold text-blue-900">Travel Analytics</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" variant="hero" className="w-full sm:w-auto px-8 py-4 text-lg bg-blue-600 text-white shadow-lg hover:bg-blue-700">
              <Link to="/tourist/register">
                Register as Tourist
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto px-8 py-4 text-lg border-blue-600 text-blue-700 hover:bg-blue-50">
              <Link to="/tourist/login">
                Login
              </Link>
            </Button>
          </div>

          {/* Stats Preview */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-2">50K+</div>
              <div className="text-blue-700 font-medium">Tourists Protected</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold text-red-600 mb-2">200+</div>
              <div className="text-blue-700 font-medium">Active Regions</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold text-green-600 mb-2">99.8%</div>
              <div className="text-blue-700 font-medium">Response Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;