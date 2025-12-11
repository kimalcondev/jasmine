import { Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative z-10 pb-8 pt-4">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-center gap-2 text-foreground/80">
          <Globe className="w-5 h-5 text-primary" />
          <span className="font-medium">www.globalacademy.edu</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
