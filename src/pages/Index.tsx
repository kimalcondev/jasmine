import Logo from "@/components/Logo";
import FeatureItem from "@/components/FeatureItem";
import { Button } from "@/components/ui/button";
import { Globe, Check } from "lucide-react";
import studentHero from "@/assets/student-hero.jpg";

const Index = () => {
  const features = [
    "Cutting-edge IT Modules",
    "Academic & Career Advancement", 
    "Personal Growth & Independence",
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 md:p-8">
      {/* Flyer Container */}
      <div className="relative w-full max-w-[480px] aspect-square bg-background rounded-2xl overflow-hidden shadow-2xl border border-border/30">
        
        {/* Background decorative blur */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
        
        {/* Content */}
        <div className="relative h-full p-6 flex flex-col">
          
          {/* Header - Logo */}
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10">
              <svg viewBox="0 0 60 60" className="w-full h-full">
                <circle cx="30" cy="30" r="28" fill="none" stroke="#099737" strokeWidth="2" />
                <path d="M30 8 C45 15, 50 30, 45 42 C40 50, 30 52, 20 48 C12 44, 8 34, 12 22 C16 12, 25 8, 30 8" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-foreground" />
                <path d="M30 14 C40 18, 44 28, 40 38 C36 46, 28 48, 22 44 C16 40, 14 32, 18 24 C22 16, 28 14, 30 14" fill="none" stroke="#099737" strokeWidth="2" />
                <circle cx="30" cy="30" r="3" fill="#099737" />
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[10px] font-semibold tracking-[0.15em] text-primary uppercase">Study World</span>
              <span className="text-sm font-display font-bold text-foreground italic">Global Academy</span>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 grid grid-cols-2 gap-4">
            
            {/* Left Column - Text */}
            <div className="flex flex-col justify-between">
              <div>
                <h1 className="font-display text-2xl md:text-3xl font-black text-foreground leading-[1.1] mb-3">
                  BA Information
                  <br />Technology for
                  <br />Business
                </h1>

                {/* Tagline Badge */}
                <div className="inline-flex items-center px-3 py-1.5 rounded bg-foreground text-background text-xs font-semibold mb-3">
                  <span className="mr-1.5 text-[8px]">◆</span>
                  Building a Global Future
                  <span className="ml-1.5 text-[8px]">◆</span>
                </div>

                <p className="text-foreground/80 text-[11px] leading-relaxed mb-3">
                  Studying abroad opens doors to new opportunities, broadens perspectives, and fosters global connections.
                </p>

                {/* Features */}
                <div className="space-y-1.5">
                  {features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                        <Check className="w-2.5 h-2.5 text-primary-foreground" strokeWidth={3} />
                      </div>
                      <span className="text-foreground/90 font-medium text-[11px]">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <Button variant="hero" className="mt-3 h-9 text-sm px-5 rounded-lg w-fit">
                Apply Now
              </Button>
            </div>

            {/* Right Column - Image */}
            <div className="relative flex items-center justify-center">
              {/* Decorative paper plane */}
              <svg className="absolute -left-2 top-8 w-8 h-8 text-muted-foreground/30 rotate-[-20deg]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" />
              </svg>

              {/* Image with decorative frame */}
              <div className="relative w-full max-w-[180px]">
                <div className="absolute -inset-2 border-2 border-foreground/20 rounded-xl transform rotate-3" />
                <div className="absolute -inset-2 border-2 border-primary/40 rounded-xl transform -rotate-2" />
                <div className="relative rounded-lg overflow-hidden shadow-xl">
                  <img
                    src={studentHero}
                    alt="Student celebrating success"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer - Skyline */}
          <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none">
            <svg viewBox="0 0 480 60" className="absolute bottom-0 w-full h-full" preserveAspectRatio="none">
              {/* Background buildings */}
              <path
                fill="#066b2b"
                d="M0,60 L0,45 L15,45 L15,35 L25,35 L25,45 L40,45 L40,30 L50,30 L50,22 L60,22 L60,30 L70,30 L70,45 L85,45 L85,38 L95,38 L95,28 L105,28 L105,38 L115,38 L115,45 L130,45 L130,32 L140,32 L140,20 L150,20 L150,32 L160,32 L160,45 L175,45 L175,40 L185,40 L185,30 L195,30 L195,40 L205,40 L205,45 L220,45 L220,35 L230,35 L230,25 L240,25 L240,35 L250,35 L250,45 L265,45 L265,38 L275,38 L275,28 L285,28 L285,38 L295,38 L295,45 L310,45 L310,32 L320,32 L320,20 L330,20 L330,32 L340,32 L340,45 L355,45 L355,40 L365,40 L365,30 L375,30 L375,40 L385,40 L385,45 L400,45 L400,35 L410,35 L410,25 L420,25 L420,35 L430,35 L430,45 L445,45 L445,38 L455,38 L455,30 L465,30 L465,38 L475,38 L475,45 L480,45 L480,60 Z"
                opacity="0.5"
              />
              {/* Foreground buildings */}
              <path
                fill="#099737"
                d="M0,60 L0,50 L20,50 L20,42 L30,42 L30,50 L50,50 L50,38 L60,38 L60,30 L70,30 L70,38 L80,38 L80,50 L100,50 L100,45 L110,45 L110,35 L120,35 L120,45 L130,45 L130,50 L150,50 L150,40 L160,40 L160,30 L170,30 L170,40 L180,40 L180,50 L200,50 L200,45 L210,45 L210,38 L220,38 L220,45 L230,45 L230,50 L250,50 L250,42 L260,42 L260,32 L270,32 L270,42 L280,42 L280,50 L300,50 L300,45 L310,45 L310,35 L320,35 L320,45 L330,45 L330,50 L350,50 L350,40 L360,40 L360,28 L370,28 L370,40 L380,40 L380,50 L400,50 L400,45 L410,45 L410,38 L420,38 L420,45 L430,45 L430,50 L450,50 L450,42 L460,42 L460,35 L470,35 L470,42 L480,42 L480,60 Z"
              />
            </svg>
            
            {/* Decorative elements */}
            <svg className="absolute bottom-3 left-6 w-6 h-8 opacity-40" viewBox="0 0 24 32" fill="none" stroke="#099737" strokeWidth="1.5">
              <path d="M12 2 L12 22 M6 28 L18 28 M4 32 L20 32 M9 22 L9 28 M15 22 L15 28" />
              <circle cx="12" cy="12" r="5" />
            </svg>
            
            {/* Books */}
            <svg className="absolute bottom-3 right-6 w-10 h-8 opacity-40" viewBox="0 0 40 32" fill="none" stroke="#099737" strokeWidth="1.5">
              <rect x="2" y="6" width="8" height="26" rx="1" />
              <rect x="12" y="2" width="8" height="30" rx="1" />
              <rect x="22" y="8" width="8" height="24" rx="1" />
              <rect x="32" y="4" width="6" height="28" rx="1" />
            </svg>
          </div>

          {/* Website URL */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-foreground/70 z-10">
            <Globe className="w-3.5 h-3.5 text-primary" />
            <span className="text-[10px] font-medium">www.globalacademy.edu</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
