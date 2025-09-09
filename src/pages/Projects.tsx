import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Building, 
  Users, 
  Calendar,
  ArrowRight,
  Network,
  Shield,
  Server
} from "lucide-react";
import { Link } from "react-router-dom";

const Projects = () => {
 const projects = [
  {
    title: "Core Banking Network Upgrade",
    client: "Bank of Abyssinia",
    category: "Network Infrastructure",
    icon: Network,
    duration: "6 months",
    teamSize: "12 professionals",
    description:
      "Designed and deployed a high-availability network infrastructure connecting 100+ branches, including redundant MPLS links, secure firewalls, and centralized monitoring.",
    technologies: ["Cisco Catalyst", "Fortinet NGFW", "MPLS", "SolarWinds"],
    results: [
      "99.95% uptime across branch network",
      "Faster and more secure transactions",
      "Centralized monitoring & alerting",
      "Future-ready scalable architecture",
    ],
  },
  {
    title: "Microfinance Core System Deployment",
    client: "Awach Saving & Credit",
    category: "Software & Infrastructure",
    icon: Server,
    duration: "4 months",
    teamSize: "8 engineers",
    description:
      "Full setup of the core banking application environment including servers, secure backups, and branch connectivity for all Awach offices.",
    technologies: ["VMware ESXi", "PostgreSQL", "Secure VPN", "Backup Systems"],
    results: [
      "Unified platform for all branches",
      "Daily automated backups",
      "Secure user access controls",
      "Improved service delivery to members",
    ],
  },
  {
    title: "Humanitarian Logistics Tracking System",
    client: "Ethiopian Red Cross Society",
    category: "Custom Software",
    icon: Shield,
    duration: "5 months",
    teamSize: "10 developers",
    description:
      "Developed a web-based logistics and inventory management platform to track relief materials, distribution, and stock levels in real-time.",
    technologies: ["React", "Node.js", "PostgreSQL", "REST APIs"],
    results: [
      "Full visibility of relief materials",
      "Faster response to emergencies",
      "Reduced wastage of resources",
      "Centralized reporting dashboard",
    ],
  },
  {
    title: "Fleet & Delivery Management System",
    client: "BeU Delivery",
    category: "Software Development",
    icon: Building,
    duration: "3 months",
    teamSize: "7 specialists",
    description:
      "Custom platform to manage riders, track deliveries, and optimize routes with live status updates for customers and dispatchers.",
    technologies: ["React Native", "Node.js", "Google Maps API", "Socket.IO"],
    results: [
      "Real-time rider tracking",
      "Optimized delivery routes",
      "Improved customer experience",
      "Scalable architecture for growth",
    ],
  },
  {
    title: "Datacenter Virtualization Project",
    client: "Wegagen Bank",
    category: "Server & Backup Solution",
    icon: Server,
    duration: "5 months",
    teamSize: "9 professionals",
    description:
      "Migrated critical banking applications to a virtualized environment, ensuring redundancy, high availability, and disaster recovery readiness.",
    technologies: ["VMware vSphere", "Veeam Backup", "SAN Storage", "Windows Server"],
    results: [
      "50% reduction in hardware footprint",
      "Rapid failover and recovery",
      "Centralized management dashboard",
      "Improved performance and uptime",
    ],
  },
];


  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center space-y-6">
            <Badge variant="secondary" className="px-4 py-2">Our Projects</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Successful IT Transformations<br />
              <span className="text-primary">Across Ethiopia</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From small offices to large enterprises, see how we've helped businesses 
              modernize their IT infrastructure and achieve their digital goals.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="shadow-card hover:shadow-card-hover transition-smooth hover:scale-[1.02] group border-2 hover:border-primary/20">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl flex items-center justify-center group-hover:shadow-lg transition-smooth">
                        <project.icon className="w-7 h-7 text-primary group-hover:scale-110 transition-smooth" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-smooth">
                          {project.title}
                        </CardTitle>
                        <p className="text-muted-foreground text-sm mt-1 font-medium">{project.client}</p>
                        <Badge variant="outline" className="mt-2 text-xs bg-primary/5 border-primary/20 text-primary">
                          {project.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6 pt-0">
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                  
                  {/* Project Details */}
                  <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">Duration</div>
                        <span className="text-sm font-medium text-foreground">{project.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">Team Size</div>
                        <span className="text-sm font-medium text-foreground">{project.teamSize}</span>
                      </div>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>Technologies Used</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary" className="text-xs px-3 py-1 bg-gradient-to-r from-primary/10 to-primary/5 text-primary border-primary/20 hover:bg-primary/15 transition-smooth">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Results */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground flex items-center space-x-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span>Key Results</span>
                    </h4>
                    <ul className="space-y-3">
                      {project.results.map((result, resultIndex) => (
                        <li key={resultIndex} className="flex items-start space-x-3 p-2 rounded-lg hover:bg-success/5 transition-smooth">
                          <div className="w-5 h-5 bg-success/10 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                            <div className="w-2 h-2 bg-success rounded-full"></div>
                          </div>
                          <span className="text-muted-foreground text-sm leading-relaxed">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center space-y-6 mb-12">
            <h2 className="font-semibold text-foreground">Project Impact</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Numbers that reflect our commitment to excellence and client success.
            </p>
          </div>
          
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "100+", label: "Projects Completed", description: "Successful implementations" },
              { number: "98%", label: "Client Satisfaction", description: "Happy customers" },
              { number: "20+", label: "Enterprise Clients", description: "Trusted partnerships" },
              { number: "24/7", label: "Support Available", description: "Always here for you" }
            ].map((stat, index) => (
              <div key={index} className="text-center space-y-3 p-6 rounded-xl bg-gradient-to-br from-background to-muted/20 border border-border hover:shadow-lg transition-smooth hover:scale-105 group">
                <div className="text-5xl font-bold bg-gradient-to-br from-primary to-primary/70 bg-clip-text text-transparent group-hover:scale-110 transition-smooth">
                  {stat.number}
                </div>
                <div className="font-semibold text-foreground text-lg">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto container-padding text-center space-y-6">
          <h2 className="font-semibold text-foreground">Ready to Start Your Project?</h2>
          <p className="text-xl text-muted-foreground">
            Join the growing list of satisfied clients who trust Waletech with their IT infrastructure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/contact">
                Discuss Your Project
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;