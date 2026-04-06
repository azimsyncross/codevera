import { BarChart2 } from "lucide-react";
import { Lightbulb } from "lucide-react";
import { Shield } from "lucide-react";
import { Flag } from "lucide-react";
import { MapPin } from "lucide-react";
import { Mail } from "lucide-react";
import { Phone } from "lucide-react";
import { Package } from "lucide-react";
import { Award } from "lucide-react";
import { Search } from "lucide-react";
import { Rocket } from "lucide-react";
import { Zap } from "lucide-react";
import {
  Monitor,
  Code2,
  Layers,
  ShoppingCart,
  Cloud,
  Settings,
  Users,
  Target,
  TrendingUp,
} from "lucide-react";
import contactInfo from "./contactInfo";
import { User } from "lucide-react";
import { Building2 } from "lucide-react";

export const data = {
  company: {
    name: contactInfo.companyName,
    tagline: contactInfo.tagline,
    description: contactInfo.description,
  },
  navigation: [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/service" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact", path: "/contact-us" },
  ],
  services: [
    {
      id: 1,
      title: "Custom Web Development",
      description:
        "Build responsive, high-performance websites tailored to your brand identity and business objectives.",
      icon: Monitor,
      features: [
        "Responsive Design",
        "CMS Integration",
        "Speed Optimization",
        "Cross-Browser Testing",
      ],
    },
    {
      id: 2,
      title: "Web Application Development",
      description:
        "Create powerful, scalable web applications that automate workflows and boost operational productivity.",
      icon: Code2,
      features: [
        "React / Vue Apps",
        "REST & GraphQL APIs",
        "Real-Time Features",
        "Progressive Web Apps",
      ],
    },
    {
      id: 3,
      title: "UI/UX Design",
      description:
        "Craft intuitive, visually stunning interfaces that delight users and drive measurable conversions.",
      icon: Layers,
      features: [
        "Wireframing",
        "Interactive Prototypes",
        "User Research",
        "Design Systems",
      ],
    },
    {
      id: 4,
      title: "E-Commerce Solutions",
      description:
        "Launch and scale your online store with custom shopping experiences and seamless payment integrations.",
      icon: ShoppingCart,
      features: [
        "Shopping Cart",
        "Payment Gateway",
        "Inventory Management",
        "Order Tracking",
      ],
    },
    {
      id: 5,
      title: "Cloud & Hosting Solutions",
      description:
        "Deploy and manage your web applications with reliable, auto-scaling cloud infrastructure.",
      icon: Cloud,
      features: [
        "Cloud Deployment",
        "SSL & Security",
        "99.9% Uptime SLA",
        "Auto-Scaling",
      ],
    },
    {
      id: 6,
      title: "Custom Software Development",
      description:
        "Develop bespoke software to solve complex business challenges and streamline day-to-day operations.",
      icon: Settings,
      features: [
        "System Integration",
        "Database Architecture",
        "API Development",
        "Ongoing Maintenance",
      ],
    },
  ],
  whyUs: [
    {
      icon: Award,
      title: "Proven Expertise",
      description:
        "Over 10+ years of experience delivering cutting-edge web solutions across diverse industries.",
    },
    {
      icon: Users,
      title: "Dedicated Team",
      description:
        "A passionate team of developers, designers, and solution architects committed to your project's success.",
    },
    {
      icon: TrendingUp,
      title: "Quality-Driven Development",
      description:
        "We follow best practices and rigorous QA processes to deliver flawless, high-performance products.",
    },
    {
      icon: Target,
      title: "Customized Solutions",
      description:
        "Tailored web solutions designed specifically for your business goals and technical requirements.",
    },
    {
      icon: Shield,
      title: "Transparent Process",
      description:
        "Clear communication, milestone-based delivery, and comprehensive documentation throughout every project.",
    },
    {
      icon: Zap,
      title: "Cutting-Edge Technology",
      description:
        "We leverage the latest frameworks, tools, and platforms to build future-proof web solutions.",
    },
  ],


  featuredServices: [
    {
      category: "Custom Web Development",
      title: "Build Powerful Web Experiences",
      description:
        "Our end-to-end web development service delivers fast, secure, and scalable websites that represent your brand and convert visitors into loyal clients. We focus on clean code and long-term maintainability.",
      benefits: [
        {
          title: "Performance-First Architecture",
          description:
            "Optimized loading speeds, lazy loading, and clean code structures for peak performance.",
        },
        {
          title: "Mobile-Responsive Design",
          description:
            "Pixel-perfect layouts that work flawlessly across all devices and screen sizes.",
        },
        {
          title: "CMS & Third-Party Integration",
          description:
            "Seamlessly connect your website with CMS platforms, CRMs, and business tools.",
        },
      ],
      stat: { value: "98%", label: "Client Satisfaction Rate" },
    },
    {
      category: "Web Application Development",
      title: "Automate & Scale Your Business",
      description:
        "Transform your business processes with custom web applications. From internal dashboards to client-facing portals, we build scalable solutions that grow with your organisation.",
      benefits: [
        {
          title: "Scalable Cloud Architecture",
          description:
            "Applications built to handle growth — from 10 to 100,000 users without missing a beat.",
        },
        {
          title: "Real-Time Capabilities",
          description:
            "Live data updates, instant notifications, and real-time collaboration features.",
        },
        {
          title: "Seamless API Integrations",
          description:
            "Connect with payment gateways, third-party services, and legacy systems effortlessly.",
        },
      ],
      stat: { value: "3x", label: "Average Productivity Boost" },
    },
  ],

  process: [
    {
      icon: Search,
      title: "Discovery & Planning",
      description:
        "We analyse your requirements, understand your business goals, and define a clear, structured project roadmap.",
    },
    {
      icon: Lightbulb,
      title: "Design & Prototype",
      description:
        "Create stunning wireframes and interactive prototypes that align with your brand vision before a single line of code is written.",
    },
    {
      icon: Rocket,
      title: "Development & Testing",
      description:
        "Build robust, scalable solutions using best-in-class technologies backed by rigorous QA and testing processes.",
    },
    {
      icon: BarChart2,
      title: "Launch & Support",
      description:
        "Deploy your solution, provide onboarding, and deliver ongoing maintenance and technical support post-launch.",
    },
  ],

  testimonials: [
    {
      quote: `${contactInfo.companyNameShort} transformed our operations completely. Their web portal streamlined our entire scheduling process and reduced admin time by over 60% within the first three months.`,
      author: "Sarah Johnson",
      position: "Operations Director",
      company: "CareConnect Health",
    },
    {
      quote: `Working with ${contactInfo.companyNameShort} has been outstanding. Their team delivered a beautifully designed web application on time and within budget. The client portal they built is exactly what we envisioned.`,
      author: "Michael Chen",
      position: "CEO",
      company: "HomeServe Platform",
    },
    {
      quote: `The e-commerce solution ${contactInfo.companyNameShort} delivered exceeded all expectations. Our online revenue doubled within six months of launch. Their attention to detail is unmatched.`,
      author: "Emily Rodriguez",
      position: "Founder",
      company: "GreenLeaf Store",
    },
    {
      quote: `Professional, responsive, and technically brilliant. ${contactInfo.companyNameShort} built our entire management system from the ground up. We couldn't be happier with the results!`,
      author: "David Park",
      position: "VP of Operations",
      company: "FinanceHub",
    },
  ],
  footer: {
    quickLinks: [
      { name: "Privacy Policy", path: "/privacy-policy" },
      { name: "Terms & Conditions", path: "/terms-conditions" },
      { name: "Refund Policy", path: "/refund-policy" },
      { name: "Cookie Policy", path: "/cookie-policy" },
    ],
  },
  about: {
    hero: {
      title: "building innovative web solutions",
      subtitle: `About ${contactInfo.companyNameShort}`,
      description:
        "Founded on the belief that technology should work for people, we build robust web ecosystems that allow businesses to thrive in a connected digital world.",
    },
    identity: [
      {
        title: "Who We Are",
        description:
          "A collective of developers, designers, and solution architects obsessed with building quality web products.",
        icon: Users,
      },
      {
        title: "Who We Serve",
        description:
          "Healthcare providers, service businesses, and enterprises looking to digitise and automate their operations.",
        icon: Target,
      },
      {
        title: "What We Deliver",
        description:
          "Scalable web solutions, transparent delivery, clean maintainable code, and measurable business impact.",
        icon: Package,
      },
      {
        title: "Our Mission",
        description:
          "To make world-class web technology accessible and effective for businesses of every size.",
        icon: Flag,
      },
    ],
    narrative: [
      {
        title: "Our Story",
        content:
          " began with a clear vision: to bridge the gap between technology and service-oriented businesses. We saw that too many great companies were held back by outdated, inefficient systems. Today, we deliver modern web solutions that power real results.",
      },
      {
        title: "Our Vision",
        content:
          "We envision a world where every business — regardless of size — can leverage enterprise-grade web technology to serve their clients better, operate more efficiently, and grow without limits.",
      },
      {
        title: "Our Goal",
        content:
          "To deliver 1,000 web-based solutions to service businesses by 2030. We are committed to continuous learning, adopting emerging technologies, and staying ahead so our clients always have the competitive edge.",
      },
    ],
    leadership: {
      name: contactInfo.contactPerson,
      position: "Founder & CEO",
      bio: "With over 15 years of experience in web technology and software development, Eva has led digital transformation projects for healthcare providers, property firms, and service businesses alike. She believes in delivering solutions that genuinely solve problems.",
      image: "",
      contact: {
        email: contactInfo.email,
        phone: contactInfo.phone,
      },
    },
  },
  contactPage: {
    header: {
      title: "Contact Us",
      breadcrumb: "Contact",
    },
    section: {
      subtitle: "Get in Touch",
      title: "Let's Build Something Great",
      description:
        "Have a project in mind or just want to learn more about our web solutions? We'd love to hear from you. Fill out the form or reach out directly.",
    },
    info: [
      {
        id: 1,
        title: "Company Name",
        value: contactInfo.companyName,
        subtext: "",
        icon: Building2,
        link: "#",
      },
      {
        id: 2,
        title: "Contact Person",
        value: contactInfo.contactPerson,
        subtext: "",
        icon: User,
        link: "#",
      },
      {
        id: 3,
        title: "Chat with us",
        value: contactInfo.email,
        subtext: "We respond within 24 hours",
        icon: Mail,
        link: `mailto:${contactInfo.email}`,
      },
      {
        id: 4,
        title: "Call us",
        value: contactInfo.phone,
        subtext: "Mon-Fri from 9am to 6pm",
        icon: Phone,
        link: `tel:${contactInfo.phone}`,
      },
      {
        id: 5,
        title: "Visit us",
        value: contactInfo.address,
        subtext: "",
        icon: MapPin,
        link: "#map",
      },
    ],
  },
  servicePage: {
    header: {
      title: "Services",
      breadcrumb: "Services",
    },
  },
  pricing: {
    header: {
      subtitle: "Transparent Pricing",
      title: "Flexible Pricing for Modern Web Solutions",
      description:
        "From professional websites to scalable web applications, our pricing is designed to support businesses at every stage of growth.",
    },

    tiers: [
      {
        id: 1,
        name: "Starter Website",
        price: "800",
        period: "",
        description:
          "Best for startups and small businesses that need a modern, professional website to establish their online presence.",
        isPopular: false,
        buttonText: "Start Your Project",
        features: [
          "Custom Website (Up to 5 Pages)",
          "Mobile-Responsive Design",
          "Modern UI/UX Layout",
          "Basic SEO Optimization",
          "Contact Forms & Lead Capture",
          "Speed & Performance Optimization",
          "1 Month Free Support",
        ],
      },

      {
        id: 2,
        name: "Business Web App",
        price: "2,500",
        period: "",
        description:
          "Ideal for growing businesses that need dynamic platforms such as dashboards, portals, or SaaS products.",
        isPopular: true,
        buttonText: "Build My Platform",
        features: [
          "Everything in Starter",
          "Custom Web Application",
          "Admin Dashboard",
          "Database Integration",
          "API Integrations",
          "Authentication & User Roles",
          "3 Months Support & Maintenance",
        ],
      },

      {
        id: 3,
        name: "Enterprise Platform",
        price: "Custom",
        period: "",
        description:
          "For organisations that require large-scale systems, enterprise platforms, or advanced integrations.",
        isPopular: false,
        buttonText: "Contact Sales",
        features: [
          "Dedicated Project Manager",
          "Enterprise Web Platform",
          "Cloud Infrastructure Setup",
          "Microservices Architecture",
          "Advanced Security & Compliance",
          "Custom API Development",
          "Long-term Maintenance & SLA",
        ],
      },
    ],
  },
};
