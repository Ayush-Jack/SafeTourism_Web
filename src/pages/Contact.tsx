import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  HelpCircle,
  Shield,
  Ambulance
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent Successfully!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const emergencyContacts = [
    {
      service: "Police Emergency",
      number: "100",
      description: "For immediate police assistance",
      icon: Shield,
      color: "text-danger"
    },
    {
      service: "Medical Emergency",
      number: "108",
      description: "Ambulance and medical emergency",
      icon: Ambulance,
      color: "text-warning"
    },
    {
      service: "Fire Emergency",
      number: "101",
      description: "Fire department emergency response",
      icon: Phone,
      color: "text-danger"
    },
    {
      service: "Tourism Helpline",
      number: "1363",
      description: "Tourist assistance and information",
      icon: HelpCircle,
      color: "text-primary"
    }
  ];

  const faqs = [
    {
      question: "How do I register as a tourist?",
      answer: "Click on 'Register as Tourist' on the home page and complete the multi-step registration form. You'll need your ID proof, travel itinerary, and emergency contact information."
    },
    {
      question: "What is a Digital Tourist ID?",
      answer: "A blockchain-secured digital identity that contains your travel information, emergency contacts, and a unique QR code for instant verification by authorities."
    },
    {
      question: "How does the SOS feature work?",
      answer: "Press and hold the red SOS button for 3 seconds to send an emergency alert with your GPS coordinates to the nearest police station, your emergency contacts, and our monitoring center."
    },
    {
      question: "What are geo-fencing alerts?",
      answer: "Automatic notifications sent when you enter high-risk or restricted areas. These help keep you safe by warning about potential dangers in your location."
    },
    {
      question: "How do I update my travel itinerary?",
      answer: "Log into your tourist dashboard and navigate to the 'Trip Details' section where you can modify your itinerary, accommodation details, and travel dates."
    },
    {
      question: "Is my personal data secure?",
      answer: "Yes, we use blockchain technology and end-to-end encryption to secure all personal data. Your information is only accessible to authorized personnel during emergencies."
    },
    {
      question: "What should I do if I lose my phone?",
      answer: "Contact the tourism helpline at 1363 immediately. We can temporarily disable your digital ID and provide alternative safety measures while you're traveling."
    },
    {
      question: "How do police access my information?",
      answer: "Police can only access your basic safety information during active emergencies or when you initiate an SOS alert. All access is logged and monitored."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Contact & Support</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get help, report issues, or reach emergency services. We're here to ensure your safety 24/7.
            </p>
          </div>

          {/* Emergency Contacts Section */}
          <Card className="mb-12 border-danger/20 bg-danger/5">
            <CardHeader>
              <CardTitle className="flex items-center text-danger">
                <Phone className="h-6 w-6 mr-2" />
                Emergency Helpline Numbers
              </CardTitle>
              <CardDescription>
                For immediate assistance, call these emergency numbers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {emergencyContacts.map((contact, index) => {
                  const Icon = contact.icon;
                  return (
                    <div key={index} className="text-center p-4 bg-background rounded-lg border border-border">
                      <Icon className={`h-8 w-8 mx-auto mb-2 ${contact.color}`} />
                      <h3 className="font-semibold text-foreground mb-1">{contact.service}</h3>
                      <div className={`text-2xl font-bold mb-1 ${contact.color}`}>{contact.number}</div>
                      <p className="text-sm text-muted-foreground">{contact.description}</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Contact Form and Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Send className="h-5 w-5 mr-2" />
                  Send us a Message
                </CardTitle>
                <CardDescription>
                  Have questions or need assistance? We'll respond within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      placeholder="Describe your query or issue..."
                      rows={5}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Contact Information
                </CardTitle>
                <CardDescription>
                  Reach out to us through multiple channels
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Tourism Department Office</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium">Head Office</p>
                        <p className="text-sm text-muted-foreground">
                          Ministry of Tourism, Government of India<br />
                          Transport Bhawan, 1 Parliament Street<br />
                          New Delhi - 110001
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">+91-11-23711234</p>
                        <p className="text-sm text-muted-foreground">General Inquiries</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">help@safetourism.gov.in</p>
                        <p className="text-sm text-muted-foreground">Email Support</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">24/7 Emergency Support</p>
                        <p className="text-sm text-muted-foreground">
                          Mon-Fri: 9:00 AM - 6:00 PM (General Inquiries)<br />
                          24/7 Emergency Response
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <h4 className="font-semibold text-foreground mb-2">Regional Offices</h4>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>Mumbai: +91-22-2266-7890</p>
                    <p>Delhi: +91-11-2345-6789</p>
                    <p>Bangalore: +91-80-1234-5678</p>
                    <p>Goa: +91-832-123-4567</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* FAQ Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <HelpCircle className="h-5 w-5 mr-2" />
                Frequently Asked Questions
              </CardTitle>
              <CardDescription>
                Find quick answers to common questions about the SafeTourism platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;