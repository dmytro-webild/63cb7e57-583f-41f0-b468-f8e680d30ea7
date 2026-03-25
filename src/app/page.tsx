"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Award, Cog, Target, Users, Sparkles, Palette, Code, ShieldCheck, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="largeSmallSizeLargeTitles"
        background="aurora"
        cardStyle="gradient-radial"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Our Work",
          id: "work",
        },
        {
          name: "Industries",
          id: "industries",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      button={{
        text: "Get Started",
        href: "#contact",
      }}
      brandName="AERRATRIC TECHNOLOGY INC"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "plain",
      }}
      imagePosition="right"
      title="Building Smarter Digital Systems for Modern Business"
      description="AERRATRIC TECHNOLOGY INC helps companies design, develop, modernize, and scale software solutions that improve operations, elevate user experiences, and unlock growth."
      tag="Custom Software • AI • Web • Mobile • Cloud"
      buttons={[
        {
          text: "Get a Free Consultation",
          href: "#contact",
        },
        {
          text: "Explore Services",
          href: "#services",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/a-sleek-modern-software-dashboard-interf-1774449397118-b4e4b82e.png"
      imageAlt="Modern software dashboard interface"
      mediaAnimation="slide-up"
      fixedMediaHeight={true}
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Enterprise",
        "SaaS",
        "Healthcare",
        "Logistics",
        "Finance",
        "Operations",
      ]}
      logos={[
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/minimalist-logo-design-for-enterprise-wi-1774449394960-06136976.png",
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/sleek-logo-design-for-saas-company-with--1774449395963-94a10109.png",
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/logo-design-for-healthcare-technology-wi-1774449396274-0aedf277.png",
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/dynamic-logo-design-for-logistics-compan-1774449395417-cbe16082.png",
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/sophisticated-logo-design-for-finance-te-1774449396589-4da87f83.png",
        "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/modern-logo-design-for-operations-manage-1774449395494-30356144.png",
      ]}
      title="Trusted Partner for High-Impact Digital Transformation"
      description="Leading companies trust AERRATRIC TECHNOLOGY INC to deliver innovative and scalable software solutions."
      showCard={true}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Product Strategy & Planning",
          description: "We help organizations define the right roadmap, validate priorities, and align technology investments with business outcomes.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/an-abstract-illustration-representing-pr-1774449395991-eee2a367.png",
          buttonIcon: Sparkles,
          buttonHref: "#contact",
        },
        {
          title: "UI/UX & Experience Design",
          description: "From concept to prototype, we design intuitive digital experiences that feel modern, fast, and built for real users.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/an-illustration-depicting-ui-ux-and-expe-1774449397966-66e5cefb.png",
          buttonIcon: Palette,
          buttonHref: "#contact",
        },
        {
          title: "Custom Software Development",
          description: "AERRATRIC TECHNOLOGY INC builds scalable web, mobile, cloud, and AI-powered solutions tailored to each client’s workflow.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/a-visual-representation-of-custom-softwa-1774449397060-51183640.png",
          buttonIcon: Code,
          buttonHref: "#contact",
        },
        {
          title: "Support & Optimization",
          description: "We keep systems secure, reliable, and performing at a high level with proactive support and infrastructure management.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/an-illustration-showing-software-support-1774449397700-ccf5af8a.png",
          buttonIcon: ShieldCheck,
          buttonHref: "#contact",
        },
        {
          title: "Growth & Modernization",
          description: "We modernize legacy systems and build scalable architecture that supports future growth without slowing the business down.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/a-dynamic-illustration-for-growth-and-mo-1774449397003-7f5a26d8.png",
          buttonIcon: TrendingUp,
          buttonHref: "#contact",
        },
      ]}
      title="End-to-end software services built around your business"
      description="We combine strategic thinking, clean design, modern engineering, and long-term support to deliver solutions that are practical, scalable, and results-driven."
    />
  </div>

  <div id="work" data-section="work">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Enterprise Workflow Automation",
          price: "Case Study",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/a-dynamic-illustration-of-enterprise-wor-1774449396500-54fce2d5.png",
          imageAlt: "Enterprise Workflow Automation",
        },
        {
          id: "2",
          name: "AI-Powered Business Intelligence Dashboard",
          price: "Case Study",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/a-visually-striking-ai-powered-business--1774449396637-8dc96417.png",
          imageAlt: "AI-Powered Business Intelligence Dashboard",
        },
        {
          id: "3",
          name: "Field Operations Mobile Platform",
          price: "Case Study",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/an-illustration-of-a-field-operations-mo-1774449396194-15987231.png",
          imageAlt: "Field Operations Mobile Platform",
        },
      ]}
      title="Our Work: Delivering Transformative Digital Solutions"
      description="Explore how AERRATRIC TECHNOLOGY INC partners with clients to achieve measurable impact through custom software, AI, and modern digital platforms."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "20+",
          title: "Years of Combined Expertise",
          description: "Deep knowledge across various tech stacks and industries.",
          icon: Users,
        },
        {
          id: "2",
          value: "100+",
          title: "Digital Solutions Delivered",
          description: "A proven track record of successful project completions.",
          icon: Award,
        },
        {
          id: "3",
          value: "End-to-End",
          title: "Strategy Through Support",
          description: "From initial concept to ongoing maintenance, we've got you covered.",
          icon: Cog,
        },
        {
          id: "4",
          value: "100%",
          title: "Focused on Client Success",
          description: "Your objectives are our priority, driving every decision and effort.",
          icon: Target,
        },
      ]}
      title="Impact-Driven Results"
      description="Our commitment to excellence translates into tangible outcomes for our partners."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      carouselMode="buttons"
      testimonials={[
        {
          id: "1",
          name: "Client Name",
          handle: "Operations Executive",
          testimonial: "AERRATRIC TECHNOLOGY INC brought structure, clarity, and execution to a complex software initiative. Their team felt like a true strategic partner.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/professional-headshot-of-a-female-operat-1774449397639-db03e749.png",
          imageAlt: "Operations Executive",
        },
        {
          id: "2",
          name: "Client Name",
          handle: "Business Leader",
          testimonial: "From discovery to delivery, they helped us modernize critical systems and create a much stronger foundation for growth.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/professional-headshot-of-a-male-business-1774449396805-45e9d9fd.png",
          imageAlt: "Business Leader",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          handle: "CTO, Innovate Solutions",
          testimonial: "The technical expertise and dedication from AERRATRIC TECHNOLOGY INC were exceptional. They delivered a robust platform that exceeded our expectations.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/professional-headshot-of-a-female-cto-lo-1774449397484-0513d956.png",
          imageAlt: "Emily Rodriguez",
        },
        {
          id: "4",
          name: "David Kim",
          handle: "Head of Product, GrowthCo",
          testimonial: "Our partnership with AERRATRIC TECHNOLOGY INC enabled us to accelerate our product roadmap significantly. Their agile approach and communication were flawless.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/professional-headshot-of-a-male-product--1774449399228-cd38a844.png",
          imageAlt: "David Kim",
        },
      ]}
      showRating={true}
      title="What Our Clients Say"
      description="Hear from businesses that have partnered with AERRATRIC TECHNOLOGY INC to build innovative software solutions and drive digital transformation."
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="About AERRATRIC TECHNOLOGY INC"
      description="AERRATRIC TECHNOLOGY INC is a leading software development partner specializing in custom solutions that power modern businesses. With a focus on strategic planning, innovative design, and robust engineering, we help companies navigate complex digital landscapes and achieve their goals. Our expertise spans web, mobile, cloud, and AI-powered solutions, ensuring future-proof technology for every client. We are committed to delivering end-to-end services, from initial concept to long-term support, ensuring sustained success and digital transformation."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/a-diverse-team-of-software-engineers-and-1774449396787-c820ea78.png"
      imageAlt="AERRATRIC TECHNOLOGY INC team collaborating in a tech office"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Let's Build Together"
      title="Ready to Start Your Digital Transformation?"
      description="Partner with AERRATRIC TECHNOLOGY INC to design, develop, and scale software solutions that drive real business value. Contact us today for a free consultation."
      buttons={[
        {
          text: "Get a Free Consultation",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Our Work",
              href: "#work",
            },
            {
              label: "Industries",
              href: "#industries",
            },
          ],
        },
        {
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="AERRATRIC TECHNOLOGY INC"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
