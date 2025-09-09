import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Server, 
  Network, 
  Shield, 
  Code, 
  Wrench,
  CheckCircle,
  ArrowRight,
  Star,
  Quote,
  Award,
  PhoneCall,
  Users,
  Zap,
  HeadphonesIcon
} from "lucide-react";
import { Link } from "react-router-dom";
import heroTech from "@/assets/hero-tech.jpg";

const Index = () => {
  const services = [
      {
    icon: PhoneCall, // ✅ New icon
    title: "IP Telephony",
    description: "Modern VoIP and PBX solutions to enhance business communication and reduce costs.",
    link: "/services"
  },
    {
      icon: Server,
      title: "IT Equipment Supply",
      description: "Premium hardware from leading brands like HP, Dell, and Cisco to power your operations.",
      link: "/services"
    },
    {
      icon: Network,
      title: "Network Infrastructure",
      description: "Complete network design, installation, and optimization for reliable connectivity.",
      link: "/services"
    },
    {
      icon: Shield,
      title: "Security & Surveillance",
      description: "Comprehensive security solutions including CCTV, access control, and monitoring.",
      link: "/services"
    },
    {
      icon: Code,
      title: "Software Development",
      description: "Custom software solutions and web applications tailored to your business needs.",
      link: "/services"
    },
    {
      icon: Wrench,
      title: "IT Support & Maintenance",
      description: "24/7 technical support and preventive maintenance to keep systems running smoothly.",
      link: "/services"
    }
  ];

  const whyChooseUs = [
    {
      icon: Award,
      title: "Quality Products",
      description: "We partner with top-tier global brands to ensure you get reliable, high-performance equipment."
    },
    {
      icon: Users,
      title: "Expert Technicians", 
      description: "Our certified professionals bring years of experience to every project and installation."
    },
    {
      icon: HeadphonesIcon,
      title: "Dependable Support",
      description: "24/7 technical support and maintenance services to keep your systems running optimally."
    },
    {
      icon: Zap,
      title: "Local Presence",
      description: "Based in Ethiopia, we understand local business needs and provide personalized service."
    }
  ];


  const clientLogos = [
    "HP", "Dell", "Cisco", "Bosch", "Microsoft", "Lenovo", "Fortinet", "Ubiquiti"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative section-padding bg-gradient-to-br from-primary/10 to-accent/5 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroTech} 
            alt="Modern IT Infrastructure" 
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/70"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge variant="secondary" className="px-4 py-2">
                Your Partner for Modern IT Solutions in Ethiopia
              </Badge>
              
              <div className="space-y-6">
                <h1 className="font-bold text-foreground leading-tight">
                  Empowering Your Business with Reliable IT Infrastructure
                </h1>
                <p className="text-xl text-muted-foreground">
                  From equipment supply to ongoing support, we provide comprehensive IT solutions 
                  that help Ethiopian businesses thrive in the digital age. Trust Waletech for 
                  quality products, expert installation, and dependable after-sales support.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="shadow-hero">
                  <Link to="/contact">
                    Get Free Consultation
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/services">Explore Our Services</Link>
                </Button>
              </div>

              <div className="flex items-center space-x-8 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-success" />
                  <span>100+ Projects Completed</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-success" />
                  <span>24/7 Support Available</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img 
                  src={heroTech} 
                  alt="Professional IT Solutions" 
                  className="rounded-2xl shadow-card-hover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center space-y-6 mb-12">
            <Badge variant="outline" className="px-4 py-2">Our Services</Badge>
            <h2 className="font-semibold text-foreground">
              Complete IT Solutions for Your Business
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We provide end-to-end IT services, from high-quality equipment supply to 
              ongoing technical support, ensuring your business stays connected and secure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth group">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-smooth">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{service.description}</p>
                  <Button variant="ghost" size="sm" asChild className="p-0 h-auto">
                    <Link to={service.link} className="text-primary hover:text-primary-dark">
                      Learn More <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center space-y-6 mb-12">
            <h2 className="font-semibold text-foreground">Why Choose Waletech?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We combine global expertise with local understanding to deliver IT solutions 
              that truly work for Ethiopian businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth text-center">
                <CardContent className="p-6 space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-4xl mx-auto container-padding text-center space-y-8">
          <h2 className="font-semibold text-foreground">
            Ready to Transform Your IT Infrastructure?
          </h2>
          <p className="text-xl text-muted-foreground">
            Join hundreds of satisfied businesses who trust Waletech for their IT needs. 
            Get started with a free consultation today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="shadow-hero">
              <Link to="/contact">
                Get Free Consultation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/projects">View Our Work</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">100+</div>
              <div className="text-muted-foreground">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">98%</div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;