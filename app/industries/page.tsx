import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { 
  ArrowRight, 
  Car, 
  Settings, 
  Cpu, 
  Zap,
  CheckCircle
} from "lucide-react"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Industries We Serve | Vertex Precision Components",
  description: "CNC machining solutions for automotive, industrial machinery, automation systems, and electronics manufacturing industries.",
}

const industries = [
  {
    id: "automotive",
    icon: Car,
    title: "Automotive",
    subtitle: "Precision Components for Automotive Manufacturing",
    description: "We supply precision-machined components to automotive manufacturers and Tier-1 suppliers. Our parts meet the demanding quality and dimensional requirements of the automotive industry.",
    applications: [
      "Engine components and brackets",
      "Transmission system parts",
      "Suspension components",
      "Sensor mounting fixtures",
      "Custom automotive tooling",
      "EV powertrain components"
    ],
    benefits: [
      "Tight tolerances for critical fits",
      "Consistent quality across batches",
      "Material traceability",
      "Quick turnaround for prototypes"
    ]
  },
  {
    id: "industrial-machinery",
    icon: Settings,
    title: "Industrial Machinery",
    subtitle: "Components for Heavy Equipment & Machinery",
    description: "Our CNC machining services support manufacturers of industrial machinery and equipment. We produce durable, precision components designed for demanding industrial applications.",
    applications: [
      "Bearing housings and supports",
      "Shaft couplings and adapters",
      "Gearbox components",
      "Machine frames and bases",
      "Hydraulic manifolds",
      "Custom machine parts"
    ],
    benefits: [
      "Heavy-duty material options",
      "Large part capacity",
      "Surface hardening coordination",
      "Assembly-ready components"
    ]
  },
  {
    id: "automation",
    icon: Cpu,
    title: "Automation Systems",
    subtitle: "Precision Parts for Robotics & Automation",
    description: "We work with automation system integrators and robotics manufacturers to deliver precision components for pick-and-place systems, assembly lines, and custom automation equipment.",
    applications: [
      "Robot arm components",
      "Actuator housings",
      "Linear guide mounts",
      "Gripper mechanisms",
      "Control system enclosures",
      "Custom end effectors"
    ],
    benefits: [
      "High precision for repeatability",
      "Lightweight material options",
      "Rapid prototyping",
      "Small batch flexibility"
    ]
  },
  {
    id: "electronics",
    icon: Zap,
    title: "Electronics Manufacturing",
    subtitle: "Enclosures & Components for Electronics",
    description: "We manufacture precision enclosures, heat sinks, and mounting components for electronics manufacturers. Our parts provide reliable protection and thermal management for electronic assemblies.",
    applications: [
      "Heat sinks and cooling solutions",
      "Electronic enclosures",
      "PCB mounting hardware",
      "EMI/RFI shielding components",
      "Connector housings",
      "Custom bus bars"
    ],
    benefits: [
      "Excellent surface finishes",
      "Anodizing and coating options",
      "Thermal conductivity optimization",
      "Design for manufacturability support"
    ]
  },
]

export default function IndustriesPage() {
  return (
    <div className="min-h-screen bg-[#F7F7F5]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-[#1E2A38] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm mb-4">
              Industries We Serve
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-poppins)] mb-6 text-balance">
              Engineering Solutions Across Industries
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              From automotive to electronics, we partner with manufacturers across 
              multiple sectors to deliver precision components that meet industry-specific 
              requirements and quality standards.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="border-b border-[#E5E4E0] bg-white sticky top-[73px] z-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex overflow-x-auto py-4 gap-6">
            {industries.map((industry) => (
              <a
                key={industry.id}
                href={`#${industry.id}`}
                className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors
                  bg-[#F0EFEC] text-[#6B6F72] hover:bg-[#E5E4E0] hover:text-[#1E2A38]"
              >
                <industry.icon className="h-4 w-4" />
                {industry.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Detail */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="space-y-24">
            {industries.map((industry, index) => (
              <div
                key={industry.id}
                id={industry.id}
                className="scroll-mt-32"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}>
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="h-16 w-16 rounded-xl bg-[#5A6A4F]/10 flex items-center justify-center">
                        <industry.icon className="h-8 w-8 text-[#5A6A4F]" />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)]">
                          {industry.title}
                        </h2>
                        <p className="text-[#B08968] font-medium">{industry.subtitle}</p>
                      </div>
                    </div>
                    
                    <p className="text-[#6B6F72] leading-relaxed mb-8">
                      {industry.description}
                    </p>

                    <div className="mb-8">
                      <h3 className="text-lg font-semibold text-[#1E2A38] mb-4 font-[family-name:var(--font-poppins)]">
                        Typical Applications
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {industry.applications.map((app, aIndex) => (
                          <div key={aIndex} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-[#5A6A4F] flex-shrink-0" />
                            <span className="text-sm text-[#1E2A38]">{app}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button
                      asChild
                      className="bg-[#B08968] hover:bg-[#9A7555] text-white font-medium"
                    >
                      <Link href="/contact">
                        Discuss Your {industry.title} Project
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>

                  {/* Benefits Card */}
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="bg-white rounded-xl p-8 border border-[#E5E4E0] shadow-sm">
                      <h3 className="text-lg font-semibold text-[#1E2A38] mb-6 font-[family-name:var(--font-poppins)]">
                        Why Partner with Us for {industry.title}
                      </h3>
                      <div className="space-y-4">
                        {industry.benefits.map((benefit, bIndex) => (
                          <div key={bIndex} className="flex items-start gap-4 py-3 border-b border-[#E5E4E0] last:border-0">
                            <div className="h-8 w-8 rounded-full bg-[#B08968]/10 flex items-center justify-center flex-shrink-0">
                              <span className="text-sm font-bold text-[#B08968]">{bIndex + 1}</span>
                            </div>
                            <span className="text-[#1E2A38] pt-1">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-[#1E2A38]">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white font-[family-name:var(--font-poppins)] mb-6 text-balance">
            Working in a Different Industry?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Our CNC machining capabilities extend beyond these industries. 
            Contact us to discuss your specific requirements and explore how 
            we can support your manufacturing needs.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-[#B08968] hover:bg-[#9A7555] text-white font-medium px-8"
          >
            <Link href="/contact">
              Request a Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
