import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { ProcessStep } from "@/components/cards/ProcessStep";
import {
  Globe,
  Smartphone,
  Bot,
  Code2,
  ArrowRight,
  Zap,
  Shield,
  Users,
  BarChart3,
  Database,
  CheckCircle2,
  TrendingUp,
  Award,
  Clock,
} from "lucide-react";
import { StarfieldBackground } from "@/components/ui/StarfieldBackground";
import { HeroVisual } from "@/components/ui/HeroVisual";
import { useRef, useEffect, useState } from "react";
import {
  motion,
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  HoverScale,
  GlowOrb,
} from "@/components/ui/motion";
import { useParallax } from "@/hooks/use-parallax";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Enterprise web applications, SaaS platforms, and admin dashboards built with modern frameworks.",
    features: ["Angular & React", "API Integrations", "Cloud-Native"],
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description:
      "Native and cross-platform mobile applications for iOS and Android with secure architecture.",
    features: ["iOS & Android", "Flutter & React Native", "Offline Support"],
  },
  {
    icon: Bot,
    title: "AI Solutions",
    description:
      "Intelligent chatbots and AI agents that automate workflows and enhance customer experiences.",
    features: ["Custom Chatbots", "Process Automation", "LLM Integration"],
  },
  {
    icon: Code2,
    title: "Custom Software",
    description:
      "Tailored software solutions designed to solve your unique business challenges.",
    features: ["System Integration", "Legacy Modernization", "Scalable Design"],
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description:
      "Transform raw data into actionable insights with advanced analytics and visualization solutions.",
    features: ["Business Intelligence", "Data Visualization", "Predictive Analytics"],
  },
  {
    icon: Database,
    title: "Data Engineering",
    description:
      "Build robust data pipelines and infrastructure to power your data-driven decisions.",
    features: ["ETL Pipelines", "Data Warehousing", "Real-time Processing"],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We analyze your requirements, understand your business goals, and identify the optimal technical approach.",
  },
  {
    number: "02",
    title: "Planning & Design",
    description:
      "Architecture design, technology selection, and detailed project roadmap with clear milestones.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "Agile development with regular updates, code reviews, and continuous integration.",
  },
  {
    number: "04",
    title: "Testing & QA",
    description:
      "Comprehensive testing including unit tests, integration tests, and performance optimization.",
  },
  {
    number: "05",
    title: "Deployment & Support",
    description:
      "Seamless deployment to production with ongoing maintenance and technical support.",
  },
];

const techLogos = [
  { name: "React", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", category: "frontend" },
  { name: "Angular", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg", category: "frontend" },
  { name: "Vue", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg", category: "frontend" },
  { name: "Next.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", category: "frontend" },
  { name: "TypeScript", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", category: "frontend" },
  { name: "Node.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", category: "backend" },
  { name: "Python", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", category: "backend" },
  { name: "ASP.NET", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg", category: "backend" },
  { name: "PostgreSQL", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", category: "database" },
  { name: "MongoDB", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", category: "database" },
  { name: "AWS", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", category: "cloud" },
  { name: "Azure", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg", category: "cloud" },
  { name: "Flutter", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg", category: "mobile" },
];

const strengths = [
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    description: "SOC 2 compliant practices, encrypted data handling, and regular security audits.",
  },
  {
    icon: Zap,
    title: "Performance Optimized",
    description: "Sub-second load times, efficient database queries, and scalable architecture.",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    description: "Senior engineers assigned to your project with direct communication.",
  },
  {
    icon: TrendingUp,
    title: "Agile Delivery",
    description: "Iterative development with bi-weekly demos and continuous feedback loops.",
  },
];

const stats = [
  { value: "10+", label: "Years Experience", icon: Clock },
  { value: "200+", label: "Solutions Delivered", icon: CheckCircle2 },
  { value: "50+", label: "Expert Engineers", icon: Users },
  { value: "15+", label: "Industries Served", icon: Award },
];

export default function Home() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [parallaxRef1, offset1] = useParallax(0.15);
  const [parallaxRef2, offset2] = useParallax(-0.1);
  const [parallaxRef3, offset3] = useParallax(0.12);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let animationId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.5;

    const animate = () => {
      if (!isPaused && container) {
        scrollPosition += scrollSpeed;
        if (scrollPosition >= container.scrollWidth / 2) {
          scrollPosition = 0;
        }
        container.scrollLeft = scrollPosition;
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-surface-dark">
        <StarfieldBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface-dark/30 to-surface-dark/80 z-[2]" />

        <div className="w-full container-wide relative z-10 pt-36 lg:pt-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-sm text-white/80 mb-8"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-brand-cyan"
                  style={{ boxShadow: "0 0 10px hsl(var(--brand-cyan))" }}
                />
                <span>Enterprise Software Development</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-display font-heading text-white"
              >
                Building{" "}
                <span className="gradient-brand-text">Scalable</span>
                <br />
                Digital Solutions
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-6 text-lg lg:text-xl text-white/60 leading-relaxed max-w-xl"
              >
                From web applications to AI-powered systems, we deliver
                enterprise-grade technology that drives performance, scalability,
                and business growth.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-8 flex flex-col sm:flex-row gap-4"
              >
                <HoverScale>
                  <Button variant="gradient" size="lg" asChild className="w-full sm:w-auto shadow-lg shadow-brand-cyan/25">
                    <Link to="/contact">
                      Start Your Project
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </Button>
                </HoverScale>
                <HoverScale>
                  <Button variant="outline-light" size="lg" asChild className="w-full sm:w-auto backdrop-blur-sm">
                    <a href="tel:+971569949346">Schedule a Call</a>
                  </Button>
                </HoverScale>
              </motion.div>

              {/* Mini stats row */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mt-12 flex flex-wrap gap-6"
              >
                {stats.map((stat, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                      <stat.icon className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-white font-heading">{stat.value}</p>
                      <p className="text-[10px] text-white/40 uppercase tracking-wider">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="hidden lg:block"
            >
              <HeroVisual />
            </motion.div>
          </div>

          {/* Technologies Auto-Scrolling */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-16 lg:mt-20 pt-8 border-t border-white/10"
          >
            <div className="flex items-center justify-between mb-6">
              <p className="text-xs text-white/40 uppercase tracking-widest font-mono">
                Technologies We Master
              </p>
            </div>
            <div
              ref={scrollContainerRef}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={() => setIsPaused(true)}
              onTouchEnd={() => setIsPaused(false)}
              className="flex items-center gap-6 overflow-x-hidden pb-4"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {[...techLogos, ...techLogos].map((tech, index) => (
                <motion.div
                  key={`${tech.name}-${index}`}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="flex flex-col items-center gap-2 shrink-0"
                >
                  <div className="w-14 h-14 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-3 flex items-center justify-center hover:bg-white/10 hover:border-brand-cyan/50 transition-all duration-300 hover:shadow-lg hover:shadow-brand-cyan/20">
                    <img src={tech.url} alt={tech.name} className="h-full w-auto" />
                  </div>
                  <span className="text-[10px] text-white/50 whitespace-nowrap font-mono">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <Section id="services" dark className="relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern-dark" />
        <div ref={parallaxRef1}>
          <motion.div style={{ transform: `translateY(${offset1}px)` }}>
            <GlowOrb color="cyan" size="xl" className="top-0 -left-48" />
          </motion.div>
        </div>
        <GlowOrb color="purple" size="lg" className="bottom-0 right-0" />
        
        <FadeInUp className="relative">
          <SectionHeader
            eyebrow="Our Services"
            title="End-to-End Technology Solutions"
            description="We provide comprehensive software development services tailored to your business needs."
          />
        </FadeInUp>

        <StaggerContainer className="relative mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                initial={{ opacity: 0, y: 60, rotateX: 8 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  features={service.features}
                />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeInUp delay={0.3} className="relative mt-12 text-center">
          <Button variant="outline-light" size="lg" asChild>
            <Link to="/services">
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </FadeInUp>
      </Section>

      {/* Why Choose Us */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh" />
        
        <FadeInUp className="relative">
          <SectionHeader
            eyebrow="Why Cosmo Tech Hub"
            title="Engineering Excellence Meets Business Understanding"
            description="We combine deep technical expertise with a strategic approach to deliver solutions that create real value."
          />
        </FadeInUp>

        <div ref={parallaxRef2} className="relative mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {strengths.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div 
                className="group relative p-6 rounded-2xl bg-card border border-border/50 hover:border-accent/30 transition-all duration-500 hover:shadow-xl hover:shadow-accent/5 text-center h-full"
                whileHover={{ y: -8, transition: { type: "spring", stiffness: 300 } }}
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-cyan/10 to-brand-purple/10 border border-accent/20 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:border-accent/40 transition-all duration-300">
                  <item.icon className="h-7 w-7 text-accent" />
                </div>
                <h4 className="font-heading font-semibold text-foreground mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Process Section */}
      <Section id="process" dark className="relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern-dark" />
        <div ref={parallaxRef3}>
          <motion.div style={{ transform: `translateY(${offset3}px)` }}>
            <GlowOrb color="purple" size="lg" className="top-1/4 -right-24" />
          </motion.div>
        </div>
        <GlowOrb color="cyan" size="md" className="bottom-1/4 -left-24" />
        
        <FadeInUp className="relative">
          <SectionHeader
            eyebrow="Our Process"
            title="How We Deliver Results"
            description="A proven methodology that ensures quality, transparency, and on-time delivery."
          />
        </FadeInUp>

        <StaggerContainer className="relative mt-16 max-w-3xl mx-auto">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProcessStep
                number={step.number}
                title={step.title}
                description={step.description}
                isLast={index === processSteps.length - 1}
              />
            </motion.div>
          ))}
        </StaggerContainer>
      </Section>

      {/* CTA Section */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh" />
        <GlowOrb color="cyan" size="xl" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        <FadeInUp className="relative text-center max-w-3xl mx-auto">
          <span className="inline-block text-sm font-semibold uppercase tracking-wider text-accent mb-4">
            Let's Build Together
          </span>
          <h2 className="text-headline font-heading font-bold">
            Ready to Transform Your{" "}
            <span className="gradient-brand-text">Business?</span>
          </h2>
          <p className="mt-6 text-xl text-muted-foreground">
            Let's discuss your project requirements and explore how we can help
            you achieve your goals with cutting-edge technology.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <HoverScale>
              <Button variant="gradient" size="lg" asChild className="shadow-lg shadow-brand-cyan/25">
                <Link to="/contact">
                  Start Your Project
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </HoverScale>
            <HoverScale>
              <Button variant="outline" size="lg" asChild>
                <Link to="/technologies">Explore Technologies</Link>
              </Button>
            </HoverScale>
          </div>
        </FadeInUp>
      </Section>
    </Layout>
  );
}
