import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Eye, Users, Award, Zap, Shield } from "lucide-react";
import teamMeeting from "@/assets/team-meeting.jpg";

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Reliability",
      description: "We deliver consistent, dependable IT solutions that businesses can count on."
    },
    {
      icon: Award,
      title: "Expertise", 
      description: "Our team brings years of experience and certified knowledge to every project."
    },
    {
      icon: Users,
      title: "Customer-First",
      description: "Your success is our priority. We listen, understand, and deliver solutions that fit."
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We stay ahead of technology trends to bring you cutting-edge solutions."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center space-y-6">
            <Badge variant="secondary" className="px-4 py-2">About Waletech</Badge>
            <h1 className="font-bold text-foreground">
              Building Ethiopia's Digital Future
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              For over a decade, Waletech has been Ethiopia's trusted partner in digital transformation, 
              helping businesses modernize their IT infrastructure and achieve their goals.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Target className="w-6 h-6 text-primary" />
                  <h2 className="font-semibold text-foreground">Our Mission</h2>
                </div>
                <p className="text-muted-foreground">
                  To empower Ethiopian businesses with reliable, modern IT solutions that drive growth, 
                  enhance productivity, and secure their digital assets. We believe technology should be 
                  an enabler, not a barrier to success.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Eye className="w-6 h-6 text-primary" />
                  <h2 className="font-semibold text-foreground">Our Vision</h2>
                </div>
                <p className="text-muted-foreground">
                  To be Ethiopia's leading IT solutions provider, recognized for our expertise, 
                  reliability, and commitment to customer success. We envision a digitally 
                  transformed Ethiopia where every business thrives with the right technology.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={teamMeeting} 
                alt="Waletech team collaboration" 
                className="rounded-2xl shadow-card-hover w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center space-y-6 mb-12">
            <h2 className="font-semibold text-foreground">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and shape how we serve our clients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;