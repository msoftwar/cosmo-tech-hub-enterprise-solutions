import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { StarfieldBackground } from "@/components/ui/StarfieldBackground";
import { FadeInUp, GlowOrb } from "@/components/ui/motion";
import { ArrowRight, Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden section-dark">
        <StarfieldBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface-dark/30 to-surface-dark/80 z-[2]" />
        <GlowOrb color="purple" size="lg" className="-top-20 -right-20 opacity-20" />

        <div className="container-wide relative z-10 py-24 text-center">
          <FadeInUp>
            <span className="text-sm font-mono uppercase tracking-widest text-accent">
              Error 404
            </span>
            <h1 className="mt-4 text-5xl md:text-6xl font-heading font-bold text-surface-dark-foreground">
              Page Not <span className="gradient-brand-text">Found</span>
            </h1>
            <p className="mt-6 text-lg text-surface-dark-foreground/70 max-w-md mx-auto">
              The page you're looking for doesn't exist or may have been moved.
            </p>
            <div className="mt-10">
              <Button variant="gradient" size="lg" asChild>
                <Link to="/">
                  <Home className="h-4 w-4" />
                  Return to Home
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </FadeInUp>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
