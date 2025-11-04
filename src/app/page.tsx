"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Award, Bot, Brain, MessageSquare, Package, Sparkles, TrendingUp, Zap } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="small"
      sizing="medium"
      background="floatingGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="minimal"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "Features", id: "features" },
            { name: "Products", id: "products" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="AI Genesis"
          button={{
            text: "Get Started",
            href: "https://app.aigenesis.com"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="The Future of AI is Here"
          description="Transform your business with cutting-edge artificial intelligence solutions that adapt, learn, and scale with your needs."
          tag="AI Revolution"
          tagIcon={Sparkles}
          imageSrc="https://images.pexels.com/photos/16629368/pexels-photo-16629368.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Close-up of hands holding a smartphone displaying the ChatGPT application interface on the screen."
          buttons={[
            {
              text: "Start Free Trial",
              href: "https://app.aigenesis.com/signup"
            },
            {
              text: "Watch Demo",
              href: "https://demo.aigenesis.com"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Pioneering AI Innovation"
          description={[
            "We're building the next generation of artificial intelligence tools that empower businesses to unlock their full potential.",
            "Our mission is to democratize AI technology, making advanced machine learning accessible to organizations of all sizes.",
            "Join thousands of forward-thinking companies that trust AI Genesis to transform their operations and drive growth."
          ]}
          buttons={[
            {
              text: "Learn More",
              href: "about"
            },
            {
              text: "Our Story",
              href: "https://aigenesis.com/story"
            }
          ]}
          showBorder={true}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwo
          title="AI-Powered Features"
          description="Discover the powerful capabilities that make AI Genesis the leading choice for intelligent automation"
          tag="Core Features"
          tagIcon={Zap}
          features={[
            {
              title: "Neural Processing",
              description: "Advanced neural networks that process and analyze data with unprecedented accuracy and speed",
              icon: Brain,
              button: {
                text: "Learn More",
                href: "features/neural"
              }
            },
            {
              title: "Smart Automation",
              description: "Intelligent automation that learns from your workflows and optimizes processes in real-time",
              icon: Bot,
              button: {
                text: "Explore",
                href: "features/automation"
              }
            },
            {
              title: "Predictive Analytics",
              description: "Harness the power of predictive modeling to anticipate trends and make data-driven decisions",
              icon: TrendingUp,
              button: {
                text: "View Demo",
                href: "features/analytics"
              }
            },
            {
              title: "Natural Language AI",
              description: "Communicate with your data using natural language queries and get instant, intelligent responses",
              icon: MessageSquare,
              button: {
                text: "Try Now",
                href: "features/nlp"
              }
            }
          ]}
          buttons={[
            {
              text: "View All Features",
              href: "features"
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="AI Solutions Suite"
          description="Choose from our comprehensive range of AI-powered products designed for modern businesses"
          tag="Products"
          tagIcon={Package}
          products={[
            {
              id: "1",
              name: "AI Assistant Pro",
              price: "Starting at $99/mo",
              imageSrc: "https://images.pexels.com/photos/15940011/pexels-photo-15940011.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Close-up of a smartphone with ChatGPT interface on a speckled surface, highlighting technology and AI.",
              onProductClick: () => window.open('https://aigenesis.com/assistant-pro', '_blank')
            },
            {
              id: "2",
              name: "ML Studio Enterprise",
              price: "Starting at $299/mo",
              imageSrc: "https://images.pexels.com/photos/3769146/pexels-photo-3769146.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "From above of crop anonymous person driving toy airplane on empty world map drawn on blackboard representing travel concept",
              onProductClick: () => window.open('https://aigenesis.com/ml-studio', '_blank')
            },
            {
              id: "3",
              name: "Voice Intelligence",
              price: "Starting at $149/mo",
              imageSrc: "https://images.pexels.com/photos/6857782/pexels-photo-6857782.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "A person interacts with a smart speaker on a marble table, showcasing contemporary technology use.",
              onProductClick: () => window.open('https://aigenesis.com/voice-ai', '_blank')
            }
          ]}
          buttons={[
            {
              text: "View All Products",
              href: "products"
            },
            {
              text: "Contact Sales",
              href: "contact"
            }
          ]}
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Trusted by Industry Leaders"
          description="Join thousands of innovative companies that rely on AI Genesis for their artificial intelligence needs"
          tag="Partners"
          tagIcon={Award}
          logos={[
            "https://images.pexels.com/photos/10142683/pexels-photo-10142683.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/267399/pexels-photo-267399.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/30608594/pexels-photo-30608594.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/16629368/pexels-photo-16629368.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/2449452/pexels-photo-2449452.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          ]}
          speed={35}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Ready to Transform Your Business?"
          description="Get in touch with our AI experts to discover how AI Genesis can revolutionize your operations and unlock new possibilities."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Full Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Work Email",
              required: true
            },
            {
              name: "company",
              type: "text",
              placeholder: "Company Name",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
              required: false
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your AI needs and goals...",
            rows: 5,
            required: true
          }}
          imageSrc="https://images.pexels.com/photos/7688173/pexels-photo-7688173.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="A diverse group of professionals engage in a collaborative team meeting in a stylish office environment."
          mediaPosition="right"
          buttonText="Get Started"
          onSubmit={(data) => console.log('Contact form submitted:', data)}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="AI Genesis"
          columns={[
            {
              items: [
                {
                  label: "Features",
                  href: "features"
                },
                {
                  label: "Products",
                  href: "products"
                },
                {
                  label: "Pricing",
                  href: "pricing"
                },
                {
                  label: "Documentation",
                  href: "https://docs.aigenesis.com"
                }
              ]
            },
            {
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Careers",
                  href: "careers"
                },
                {
                  label: "Blog",
                  href: "blog"
                },
                {
                  label: "Press",
                  href: "press"
                }
              ]
            },
            {
              items: [
                {
                  label: "Support",
                  href: "support"
                },
                {
                  label: "Contact",
                  href: "contact"
                },
                {
                  label: "Community",
                  href: "https://community.aigenesis.com"
                },
                {
                  label: "Status",
                  href: "https://status.aigenesis.com"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}