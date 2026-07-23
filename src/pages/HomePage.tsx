import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import HeroSplitVerticalMarqueeTall from '@/components/sections/hero/HeroSplitVerticalMarqueeTall';
import MetricsMediaCards from '@/components/sections/metrics/MetricsMediaCards';
import PricingMediaCards from '@/components/sections/pricing/PricingMediaCards';
import SocialProofMarquee from '@/components/sections/social-proof/SocialProofMarquee';
import TestimonialMarqueeOverlayCards from '@/components/sections/testimonial/TestimonialMarqueeOverlayCards';
import { ShieldCheck, TrendingUp, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroSplitVerticalMarqueeTall
      tag="Expert Web Solutions"
      title="We Build High-Performing Websites That Grow Your Business"
      description="Professional, fast-loading, mobile-friendly sites for U.S. businesses. Get online in 7-14 days and let us handle the tech headache."
      primaryButton={{
        text: "Start Your Project",
        href: "#contact",
      }}
      secondaryButton={{
        text: "View Packages",
        href: "#pricing",
      }}
      leftItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/diverse-team-office-clerks-checking-accounting-figures-paperwork_482257-123858.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/female-web-designer-office-with-laptop_23-2149749908.jpg",
        },
      ]}
      rightItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/entrepreneur-drafting-architectural-blueprints-planning-office-relocation_482257-91072.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/job-colleagues-working-mobile-phone-graphs_23-2148761321.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="why-us" data-section="why-us">
    <SectionErrorBoundary name="why-us">
          <AboutFeaturesSplit
      tag="Why ForgeByFrank"
      title="Focus On Your Business, We’ll Handle The Tech"
      description="You shouldn't have to worry about hosting, security, or updates. We build professional sites that build trust and drive real leads."
      items={[
        {
          icon: Zap,
          title: "Lightning Fast",
          description: "Sites optimized for speed to keep customers engaged.",
        },
        {
          icon: ShieldCheck,
          title: "Secure & Reliable",
          description: "Managed security, backups, and hosting maintenance.",
        },
        {
          icon: TrendingUp,
          title: "Lead Focused",
          description: "Modern designs meant to convert visitors into clients.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/conceptual-3d-illustration-karateka-motion-design_183364-124089.jpg"
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="how-it-works" data-section="how-it-works">
    <SectionErrorBoundary name="how-it-works">
          <MetricsMediaCards
      tag="Our Process"
      title="Launch Ready In 2 Weeks"
      description="A streamlined process to get your business up and running."
      metrics={[
        {
          value: "01",
          title: "Discovery",
          description: "We learn your business and goals.",
          imageSrc: "http://img.b2bpic.net/free-photo/managing-smart-speakers-concept_23-2150170088.jpg",
        },
        {
          value: "02",
          title: "Build",
          description: "Development begins in modern, fast tools.",
          imageSrc: "http://img.b2bpic.net/free-photo/animated-eraser-climbing-with-backpack-still-life_23-2149911067.jpg",
        },
        {
          value: "03",
          title: "Launch",
          description: "Your site goes live to the world.",
          imageSrc: "http://img.b2bpic.net/free-photo/blue-vivid-optic-fiber_23-2148779320.jpg",
        },
        {
          value: "04",
          title: "Care",
          description: "Optional maintenance and updates.",
          imageSrc: "http://img.b2bpic.net/free-photo/arrow-symbol-illustrated_23-2151909715.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingMediaCards
      tag="Simple Packages"
      title="Transparent Pricing"
      description="All payments are handled securely through Stripe."
      plans={[
        {
          tag: "Most Popular",
          price: "$1,200",
          period: "one-time",
          features: [
            "Up to 7 Pages",
            "Mobile Friendly",
            "Fast Loading",
            "SEO Basics",
            "$175/mo Retainer Option",
          ],
          primaryButton: {
            text: "Get Pro Package",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-desk-concept-with-copy-space_23-2148459713.jpg",
        },
        {
          tag: "Custom",
          price: "$1,500+",
          period: "starting",
          features: [
            "Custom Design Scope",
            "Priority Build Speed",
            "Advanced Integrations",
            "Full Monthly Care",
            "$199+/mo Retainer Option",
          ],
          primaryButton: {
            text: "Get Growth Package",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/empty-conference-room-within-corporation-designed-productivity_482257-124018.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="social-proof" data-section="social-proof">
    <SectionErrorBoundary name="social-proof">
          <SocialProofMarquee
      tag="Trusted By Businesses"
      title="Serving Across The U.S."
      names={[
        "Small Biz Inc",
        "Creative Labs",
        "US Tech Solutions",
        "Local Pros",
        "Growth Partners",
        "Modern Retail",
        "Design Collective",
      ]}
      textAnimation="fade"
      description="Description"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialMarqueeOverlayCards
      tag="Client Love"
      title="What Owners Say"
      testimonials={[
        {
          name: "Sarah Miller",
          role: "CEO",
          company: "Growth Co",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smart-brunette-glasses-street-with-interesting-architecture-background_613910-14022.jpg",
        },
        {
          name: "David Kim",
          role: "Owner",
          company: "Local Shop",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-man-posing_23-2150171293.jpg",
        },
        {
          name: "Emily Chen",
          role: "Founder",
          company: "Creative Hub",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-winking_23-2148543300.jpg",
        },
        {
          name: "Marcus Reid",
          role: "Manager",
          company: "Biz Solutions",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-business-man-suit-office_1303-21175.jpg",
        },
        {
          name: "Elena Rossi",
          role: "Owner",
          company: "Artisan Works",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-serious-middle-aged-business-leader_1262-4838.jpg",
        },
      ]}
      textAnimation="slide-up"
      description="Description"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSplitMedia
      tag="Common Questions"
      title="Everything You Need To Know"
      items={[
        {
          question: "How long does it take?",
          answer: "Most websites go live in 7 to 14 days.",
        },
        {
          question: "Is hosting included?",
          answer: "We handle all technical aspects of hosting and security with our optional monthly retainer.",
        },
        {
          question: "What tools do you use?",
          answer: "We use modern, industry-standard tools to ensure sites are fast, secure, and easily maintainable.",
        },
        {
          question: "Can I request changes later?",
          answer: "Yes, our monthly retainer covers quick content updates so you can focus on your business.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/circuit-board-close-up-with-different-connections_23-2149174337.jpg"
      textAnimation="fade"
      description="Description"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Ready to get started?"
      text="Let’s build your new website. Contact us at forgebyfrank@gmail.com or follow us on Instagram @forgebyfrank."
      primaryButton={{
        text: "Email Us",
        href: "mailto:forgebyfrank@gmail.com",
      }}
      secondaryButton={{
        text: "Follow on IG",
        href: "https://instagram.com/forgebyfrank",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
