import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Server, 
  Network, 
  Shield, 
  Code, 
  Wrench,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

const Services = () => {
 const services = [
  {
    icon: Server,
    title: "IT Equipment Supply",
    description: "Premium hardware solutions from leading global brands to power your business operations.",
    features: [
      "Enterprise servers and workstations",
      "Network equipment (routers, switches, firewalls)",
      "Storage solutions and backup systems",
      "Professional consultation and sizing"
    ],
    brands: ["HP", "Dell", "Cisco", "Lenovo"]
  },
  {
    icon: Network,
    title: "Network Infrastructure",
    description: "Complete network design, installation, and optimization for reliable connectivity.",
    features: [
      "LAN/WAN network design and implementation",
      "Structured cabling systems",
      "Wireless network solutions",
      "Network security configuration"
    ],
    brands: ["Cisco", "Ubiquiti", "Fortinet", "Mikrotik"]
  },
  {
    icon: Shield,
    title: "Security & Surveillance Systems",
    description: "Comprehensive security solutions to protect your business assets and operations.",
    features: [
      "HD CCTV camera systems",
      "Access control and biometric systems",
      "Video recording and monitoring solutions",
      "Integration with existing security infrastructure"
    ],
    brands: ["Bosch", "Hikvision", "Axis", "Dahua"]
  },
  {
    icon: Code,
    title: "Software & Web Development",
    description: "Custom software solutions and web applications tailored to your business needs.",
    features: [
      "Business management software",
      "E-commerce and corporate websites",
      "Mobile application development",
      "System integration and APIs"
    ],
    brands: ["Custom Solutions", "React", "Node.js", "Python"]
  },
  {
    icon: Wrench,
    title: "IT Support & Maintenance",
    description: "Comprehensive technical support to keep your IT systems running smoothly.",
    features: [
      "24/7 technical support hotline",
      "Preventive maintenance programs",
      "Remote monitoring and management",
      "On-site technical services"
    ],
    brands: ["Service Excellence", "Quick Response", "Expert Team", "Reliable Support"]
  },
  {
    icon: Network, // You can also use a VoIP or phone icon from Lucide if you want
    title: "IP Telephony & Call Center Solutions",
    description: "VoIP installations with a robust network design — available both on-premises and in the cloud.",
    features: [
      "PBX installation and configuration (on-prem & cloud)",
      "Call routing and IVR setup",
      "VoIP phone provisioning and integration",
      "Scalable call center software deployment"
    ],
    brands: ["Asterisk", "3CX", "FreePBX", "Cisco Unified Communications"]
  }
];


  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center space-y-6">
            <Badge variant="secondary" className="px-4 py-2">Our Services</Badge>
            <h1 className="font-bold text-foreground">
              Complete IT Solutions for Your Business
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From equipment supply to ongoing support, we provide comprehensive IT services 
              that help Ethiopian businesses thrive in the digital age.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-foreground">{service.title}</CardTitle>
                      <p className="text-muted-foreground text-sm mt-1">{service.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Features */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-foreground">What's Included:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Brands */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-foreground">Trusted Partners:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.brands.map((brand, brandIndex) => (
                        <Badge key={brandIndex} variant="outline" className="text-xs">
                          {brand}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-4xl mx-auto container-padding text-center space-y-6">
          <h2 className="font-semibold text-foreground">Ready to Transform Your IT Infrastructure?</h2>
          <p className="text-xl text-muted-foreground">
            Let our experts assess your needs and recommend the best solutions for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/contact">
                Get Free Consultation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/projects">View Our Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;