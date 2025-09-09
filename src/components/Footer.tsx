import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter } from "lucide-react";
import walelogo from "@/assets/wale.png";


const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="max-w-7xl mx-auto container-padding section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4 flex flex-col items-center text-center">
            <div className="h-64 w-64rounded-lg overflow-hidden flex items-center justify-center">
              <img
                src={walelogo}
                alt="Waletech Logo"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>


          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-muted-foreground hover:text-primary transition-smooth">Home</Link></li>
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-smooth">About Us</Link></li>
              <li><Link to="/services" className="text-muted-foreground hover:text-primary transition-smooth">Services</Link></li>
              <li><Link to="/projects" className="text-muted-foreground hover:text-primary transition-smooth">Projects</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-smooth">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-muted-foreground">IT Equipment Supply</li>
              <li className="text-muted-foreground">Network Infrastructure</li>
              <li className="text-muted-foreground">Security Systems</li>
              <li className="text-muted-foreground">Software Development</li>
              <li className="text-muted-foreground">IT Support</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground text-sm">Bole, Frendship mall, Addis Ababa</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground text-sm">+251 989 528 409 </span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground text-sm">info@waletech.et</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Waletech. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;