"use client";
import {
  IconSparkles,
  IconChartLine,
  IconChartBar,
  IconBell,
  IconTrendingUp,
  IconLanguage,
  IconFileText,
  IconDownload,
  IconBrain,
  IconBrandPython,
  IconDatabase,
  IconBrandReact,
  IconCamera,
  IconCurrencyRupee,
  IconBolt,
  IconTarget,
  IconSun,
  IconPhone,
  IconStack2,
  IconMail,
  IconMessage,
  IconUser,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import toast from "react-hot-toast";

const features = [
  {
    icon: IconBolt,
    title: "Real-time Detection",
    description:
      "Instant currency recognition with lightning-fast processing speeds for seamless user experience.",
  },
  {
    icon: IconTarget,
    title: "YOLOv8 Powered Accuracy",
    description:
      "Leverages the latest YOLOv8 architecture for industry-leading detection precision and reliability.",
  },
  {
    icon: IconCurrencyRupee,
    title: "All Indian Denominations",
    description:
      "Comprehensive support for ₹10, ₹20, ₹50, ₹100, ₹200, ₹500, and ₹2000 currency notes.",
  },
  {
    icon: IconSun,
    title: "Low-Light Performance",
    description:
      "Advanced algorithms ensure accurate detection even in challenging lighting and cluttered environments.",
  },
  {
    icon: IconPhone,
    title: "Mobile & Edge Ready",
    description:
      "Optimized for deployment on mobile devices and edge computing platforms for on-the-go detection.",
  },
  {
    icon: IconStack2,
    title: "Fintech Integration",
    description:
      "Perfect for fintech apps, accessibility tools, cash handling automation, and financial inclusion projects.",
  },
];
const steps = [
  {
    icon: IconDownload,
    title: "Upload Image",
    description:
      "Easily upload images of Indian currency notes through our intuitive interface.",
  },
  {
    icon: IconBrain,
    title: "Analyze",
    description:
      "Our AI models process images to accurately detect and identify Indian currency denominations.",
  },
  {
    icon: IconChartLine,
    title: "Visualize",
    description:
      "View detailed results and insights through our user-friendly dashboard.",
  },
];
const techStack = [
  { name: "Python", color: "from-blue-500 to-yellow-500" },
  { name: "Flask", color: "from-gray-700 to-gray-900" },
  { name: "Next.js", color: "from-gray-800 to-black" },
  { name: "MongoDB", color: "from-green-500 to-green-700" },
  { name: "DaisyUI", color: "from-purple-500 to-pink-500" },
  { name: "HuggingFace", color: "from-yellow-400 to-orange-500" },
];

export default function Home() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
  };
  return (
    <>
      <section className="min-h-screen flex items-center justify-center overflow-hidden text-base-content px-10 bg-base-300">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-linear-to-br from-primary/50 via-neutral to-primary/50 rounded-full opacity-20 blur-3xl animate-float"></div>
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-linear-to-br from-secondary/50 via-neutral to-secondary/50 rounded-full opacity-20 blur-3xl animate-float"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left space-y-4 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium">
                <IconSparkles className="w-4 h-4 text-primary" />
                <span className="text-base-content">AI-Powered Analytics</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="bg-clip-text bg-linear-to-r from-primary to-secondary text-transparent">
                  {" "}
                  Rupya Pehachano{" "}
                </span>
                with AI: Smart Indian Currency Identifier
              </h1>

              <p className="text-xl text-base-content/60 max-w-2xl">
                Revolutionary AI-powered system for instant and accurate Indian
                currency detection using advanced YOLOv8 technology.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="btn btn-lg btn-primary hover:scale-105 transition-transform">
                  <IconSparkles className="w-5 h-5" />
                  Get Started
                </button>
                <button className="btn btn-lg btn-info btn-outline hover:scale-105 transition-transform">
                  <IconChartLine className="w-5 h-5" />
                  View Demo
                </button>
              </div>
            </div>

            {/* Right Content - Dashboard Preview */}
            <div
              className="relative animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-b/50 backdrop-blur-sm">
                <img
                  src={"/dashboard-preview.webp"}
                  alt="InstaPulse AI Dashboard Preview showing sentiment analysis charts and metrics"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-primary/20 via-transparent to-secondary/20 pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-10 bg-base-200" ref={ref} id={"about"}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
              About{" "}
              <span className="bg-clip-text bg-linear-to-r from-primary to-secondary text-transparent">
                Rupya Pehachano
              </span>
            </h2>

            <div className="card bg-base-300 shadow-xl max-w-4xl mx-auto">
              <div className="card-body">
                <div className="flex justify-center gap-8 mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <IconBrain className="w-12 h-12 text-primary" />
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <IconCamera className="w-12 h-12 text-secondary" />
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <IconCurrencyRupee className="w-12 h-12 text-accent" />
                  </motion.div>
                </div>

                <p className="text-lg text-center leading-relaxed">
                  RupyaPehachano is an innovative AI-powered system that
                  leverages the cutting-edge{" "}
                  <span className="font-bold text-primary">YOLOv8</span> deep
                  learning architecture to detect and recognize Indian currency
                  notes from images in real-time. Our solution provides instant,
                  accurate identification of all major Indian denominations,
                  making it an invaluable tool for fintech applications,
                  accessibility solutions, and automated financial systems.
                </p>

                <p className="text-lg text-center leading-relaxed mt-4">
                  Built with state-of-the-art computer vision technology,
                  RupyaPehachano ensures reliable performance even in
                  challenging conditions such as low-light environments,
                  cluttered backgrounds, and varying note orientations.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-10 bg-base-300" id="features">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Powerful <span className="text-base-content">Features</span>
            </h2>
            <p className="text-xl text-neutral-foreground max-w-2xl mx-auto">
              Everything you need to understand and leverage Instagram sentiment
              data
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in border border-b"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-body">
                  <div className="w-16 h-16 bg-linear-to-tr from-primary/40 to-primary/20 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                    <feature.icon className="w-8 h-8 text-base-content" />
                  </div>
                  <h3 className="card-title text-xl mb-2">{feature.title}</h3>
                  <p className="text-neutral-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 px-10 bg-base-200" id="how-it-works">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              How It <span className="text-base-content">Works</span>
            </h2>
            <p className="text-xl text-neutral-foreground max-w-2xl mx-auto">
              Three simple steps to unlock powerful Instagram sentiment insights
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connection lines */}
            <div className="hidden md:block absolute top-24 left-0 right-0 h-1 gradient-full opacity-30"></div>

            {steps.map((step, index) => (
              <div
                key={index}
                className="relative text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="relative inline-flex mb-6">
                  <div className="w-24 h-24 bg-linear-to-tr from-primary/40 to-primary/20 rounded-full flex items-center justify-center shadow-xl relative z-10">
                    <step.icon className="w-12 h-12 text-white" />
                  </div>
                  <div className="absolute inset-0 gradient-secondary rounded-full blur-xl opacity-50 animate-glow"></div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center font-bold shadow-lg z-20">
                    {index + 1}
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-neutral-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 px-10 bg-base-300" id="tech-stack">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Built with <span className="text-base-content">Modern Tech</span>
            </h2>
            <p className="text-xl text-neutral-foreground max-w-2xl mx-auto">
              Powered by industry-leading technologies and frameworks
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="card bg-card hover:shadow-xl transition-all duration-300 hover:scale-110 animate-fade-in border border-b"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-body items-center justify-center p-6">
                  <div
                    className={`w-16 h-16 bg-linear-to-br ${tech.color} rounded-xl mb-3 flex items-center justify-center shadow-lg`}
                  >
                    <div className="w-12 h-12 bg-white/20 rounded-lg backdrop-blur-sm"></div>
                  </div>
                  <h3 className="font-semibold text-center">{tech.name}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Additional tech icons */}
          <div className="flex justify-center items-center gap-8 mt-12 flex-wrap">
            <div className="flex items-center gap-3 px-6 py-3 bg-card rounded-full shadow-md border border-b">
              <IconBrandPython className="w-6 h-6 text-primary" />
              <span className="font-medium">Python AI Models</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 bg-card rounded-full shadow-md border border-b">
              <IconDatabase className="w-6 h-6 text-accent" />
              <span className="font-medium">Real-time Database</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 bg-card rounded-full shadow-md border border-b">
              <IconBrandReact className="w-6 h-6 text-secondary" />
              <span className="font-medium">Modern UI</span>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-base-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Contact Us</h2>
            <p className="text-lg text-base-content/60">
              We're here to help you adopt blockchain certification!
            </p>
          </div>

          <div className="border-primary/50 shadow-lg px-4 py-6 md:px-8 md:py-10 bg-base-100 rounded-xl border max-w-2xl mx-auto">
            <div className="card-title bg-primary/10 border-b border-primary/50 p-6">
              Get in Touch
            </div>
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">
                    <IconUser className="h-4 w-4 text-base-content/60 inline-block mr-2" />
                    Your Name <span className="text-error">*</span>{" "}
                  </legend>
                  <input
                    type="text"
                    placeholder="What is your name?"
                    className="input input-primary w-full"
                  />
                </fieldset>

                <fieldset className="fieldset">
                  <legend className="fieldset-legend">
                    <IconMail className="h-4 w-4 text-base-content/60" />
                    Your Email <span className="text-error">*</span>
                  </legend>
                  <input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    required
                    className="input input-primary w-full"
                  />
                </fieldset>

                <fieldset className="fieldset">
                  <legend className="fieldset-legend">
                    <IconMessage className="h-4 w-4 text-base-content/60" />
                    Message
                  </legend>
                  <textarea
                    id="message"
                    placeholder="Tell us about your certification needs..."
                    required
                    className="textarea textarea-primary w-full h-32"
                  />
                </fieldset>

                <button type="submit" className="btn btn-primary btn-lg w-full">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
