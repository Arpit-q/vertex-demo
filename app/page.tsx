import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { 
  Cog, 
  CircleDot, 
  Layers, 
  Factory, 
  Wrench,
  Car,
  Settings,
  Cpu,
  Zap,
  CheckCircle,
  ArrowRight,
  ChevronDown,
  Shield,
  Clock,
  Users
} from "lucide-react"

const capabilities = [
  {
    icon: Cog,
    title: "CNC Milling",
    description: "3-axis and 4-axis milling for complex geometries and tight tolerances."
  },
  {
    icon: CircleDot,
    title: "CNC Turning",
    description: "Precision turning for cylindrical components with excellent surface finish."
  },
  {
    icon: Layers,
    title: "Prototype Development",
    description: "Rapid prototyping services to bring your designs to production quickly."
  },
  {
    icon: Factory,
    title: "Production Machining",
    description: "Small to medium batch production with consistent quality output."
  },
  {
    icon: Wrench,
    title: "Secondary Operations",
    description: "Drilling, tapping, surface finishing, and polishing services."
  },
]

const industries = [
  {
    icon: Car,
    title: "Automotive",
    description: "Engine components, transmission parts, and custom automotive fixtures."
  },
  {
    icon: Settings,
    title: "Industrial Machinery",
    description: "Machine components, bearings housings, and precision assemblies."
  },
  {
    icon: Cpu,
    title: "Automation Systems",
    description: "Robotic components, actuator housings, and control system parts."
  },
  {
    icon: Zap,
    title: "Electronics",
    description: "Enclosures, heat sinks, and precision mounting components."
  },
]

const materials = [
  "Aluminum",
  "Stainless Steel",
  "Brass",
  "Mild Steel",
  "Copper",
  "Engineering Plastics"
]

const trustIndicators = [
  { value: "8+", label: "Years Manufacturing Experience" },
  { value: "40+", label: "Engineering Clients Served" },
  { value: "8", label: "CNC Machines in Operation" },
  { value: "15+", label: "Skilled Team Members" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F7F7F5]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-[#1E2A38] overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm">
                  Precision Engineering Since 2016
                </p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight font-[family-name:var(--font-poppins)] text-balance">
                  Precision CNC Machining for Reliable Engineering Components
                </h1>
                <p className="text-lg text-gray-300 leading-relaxed max-w-xl">
                  Delivering precision-machined components for automotive, industrial machinery, 
                  and engineering applications using advanced CNC technology.
                </p>
              </div>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#B08968] hover:bg-[#9A7555] text-white font-medium px-8 py-6 text-base"
                >
                  <Link href="/contact">
                    Request a Quote
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-[#1E2A38] font-medium px-8 py-6 text-base bg-transparent"
                >
                  <Link href="/capabilities">View Capabilities</Link>
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-gray-600">
                {trustIndicators.map((item, index) => (
                  <div key={index} className="text-center">
                    <p className="text-3xl font-bold text-[#B08968] font-[family-name:var(--font-poppins)]">
                      {item.value}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Visual */}
            <div className="relative hidden lg:block">
              <div className="relative aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-[#2A3A4A] to-[#1E2A38] border border-gray-700">
                {/* Decorative CNC Pattern */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-64 h-64">
                    {/* Outer ring */}
                    <div className="absolute inset-0 rounded-full border-4 border-[#B08968]/30 animate-spin" style={{ animationDuration: '20s' }} />
                    {/* Middle ring */}
                    <div className="absolute inset-8 rounded-full border-2 border-[#5A6A4F]/40 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
                    {/* Inner circle */}
                    <div className="absolute inset-16 rounded-full bg-gradient-to-br from-[#B08968] to-[#9A7555] flex items-center justify-center">
                      <Cog className="h-16 w-16 text-white animate-spin" style={{ animationDuration: '10s' }} />
                    </div>
                    {/* Precision marks */}
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-4 bg-[#B08968]/60"
                        style={{
                          top: '50%',
                          left: '50%',
                          transform: `rotate(${i * 45}deg) translateY(-120px)`,
                          transformOrigin: '0 0',
                        }}
                      />
                    ))}
                  </div>
                </div>
                {/* Grid overlay */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: 'linear-gradient(#6B6F72 1px, transparent 1px), linear-gradient(90deg, #6B6F72 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }} />
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
            <p className="text-sm text-gray-400 mb-2">Explore Our Capabilities</p>
            <ChevronDown className="h-6 w-6 text-[#B08968] mx-auto animate-bounce" />
          </div>
        </div>
      </section>

      {/* Capabilities Overview */}
      <section className="py-20 lg:py-28 bg-[#F7F7F5]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm mb-4">
              What We Do
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)] text-balance">
              Comprehensive CNC Machining Capabilities
            </h2>
            <p className="mt-4 text-[#6B6F72] leading-relaxed">
              From prototype to production, we deliver precision-engineered components 
              with exceptional quality and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((capability, index) => (
              <div
                key={index}
                className="group bg-white rounded-lg p-8 border border-[#E5E4E0] hover:border-[#B08968] hover:shadow-lg transition-all duration-300"
              >
                <div className="h-14 w-14 rounded-lg bg-[#1E2A38] flex items-center justify-center mb-6 group-hover:bg-[#B08968] transition-colors">
                  <capability.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#1E2A38] mb-3 font-[family-name:var(--font-poppins)]">
                  {capability.title}
                </h3>
                <p className="text-[#6B6F72] leading-relaxed">
                  {capability.description}
                </p>
              </div>
            ))}
            
            {/* CTA Card */}
            <div className="bg-[#1E2A38] rounded-lg p-8 flex flex-col justify-center">
              <h3 className="text-xl font-semibold text-white mb-3 font-[family-name:var(--font-poppins)]">
                Need Custom Machining?
              </h3>
              <p className="text-gray-400 mb-6">
                Contact us with your specifications for a tailored solution.
              </p>
              <Button
                asChild
                className="bg-[#B08968] hover:bg-[#9A7555] text-white font-medium w-fit"
              >
                <Link href="/contact">
                  Get a Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-20 lg:py-28 bg-[#F5F3EE]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm mb-4">
              Industries We Serve
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)] text-balance">
              Engineering Solutions Across Industries
            </h2>
            <p className="mt-4 text-[#6B6F72] leading-relaxed">
              We partner with businesses across multiple sectors, delivering precision 
              components that meet industry-specific requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="flex gap-6 bg-white rounded-lg p-8 border border-[#E5E4E0] hover:shadow-lg transition-shadow"
              >
                <div className="h-16 w-16 rounded-lg bg-[#5A6A4F]/10 flex items-center justify-center flex-shrink-0">
                  <industry.icon className="h-8 w-8 text-[#5A6A4F]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#1E2A38] mb-2 font-[family-name:var(--font-poppins)]">
                    {industry.title}
                  </h3>
                  <p className="text-[#6B6F72] leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              variant="outline"
              className="border-2 border-[#1E2A38] text-[#1E2A38] hover:bg-[#1E2A38] hover:text-white font-medium px-8"
            >
              <Link href="/industries">
                Explore All Industries
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-20 lg:py-28 bg-[#F7F7F5]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm mb-4">
                Materials We Work With
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)] mb-6 text-balance">
                Quality Materials for Precision Results
              </h2>
              <p className="text-[#6B6F72] leading-relaxed mb-8">
                We work with a wide range of metals and engineering materials, 
                ensuring the right material selection for your specific application 
                requirements.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {materials.map((material, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#5A6A4F]" />
                    <span className="text-[#1E2A38] font-medium">{material}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg aspect-square flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="h-12 w-12 mx-auto mb-2 rounded-full bg-[#B08968]/20 flex items-center justify-center">
                        <Layers className="h-6 w-6 text-[#B08968]" />
                      </div>
                      <p className="text-sm font-medium text-[#1E2A38]">Aluminum</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg aspect-[4/3] flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="h-12 w-12 mx-auto mb-2 rounded-full bg-white/30 flex items-center justify-center">
                        <Layers className="h-6 w-6 text-gray-700" />
                      </div>
                      <p className="text-sm font-medium text-gray-800">Stainless Steel</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-gradient-to-br from-amber-200 to-amber-300 rounded-lg aspect-[4/3] flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="h-12 w-12 mx-auto mb-2 rounded-full bg-amber-500/20 flex items-center justify-center">
                        <Layers className="h-6 w-6 text-amber-700" />
                      </div>
                      <p className="text-sm font-medium text-amber-900">Brass</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-orange-200 to-orange-300 rounded-lg aspect-square flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="h-12 w-12 mx-auto mb-2 rounded-full bg-orange-500/20 flex items-center justify-center">
                        <Layers className="h-6 w-6 text-orange-700" />
                      </div>
                      <p className="text-sm font-medium text-orange-900">Copper</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-20 lg:py-28 bg-[#1E2A38]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm mb-4">
              Quality Assurance
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-[family-name:var(--font-poppins)] text-balance">
              Committed to Precision & Quality
            </h2>
            <p className="mt-4 text-gray-400 leading-relaxed">
              Every component we manufacture undergoes rigorous quality checks to ensure 
              it meets your exact specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="h-16 w-16 rounded-full bg-[#B08968]/20 flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-[#B08968]" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-[family-name:var(--font-poppins)]">
                Precision Tolerance
              </h3>
              <p className="text-gray-400">
                Achieving tight tolerances down to ±0.01mm for critical components.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="h-16 w-16 rounded-full bg-[#B08968]/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-[#B08968]" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-[family-name:var(--font-poppins)]">
                Inspection Process
              </h3>
              <p className="text-gray-400">
                Multi-stage inspection using calibrated measuring instruments.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="h-16 w-16 rounded-full bg-[#B08968]/20 flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-[#B08968]" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-[family-name:var(--font-poppins)]">
                On-Time Delivery
              </h3>
              <p className="text-gray-400">
                Reliable delivery schedules to keep your production on track.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-[#F5F3EE]">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)] mb-6 text-balance">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-[#6B6F72] mb-8 max-w-2xl mx-auto">
            Upload your drawings and specifications for a detailed quote. 
            Our engineering team will review your requirements and provide 
            a competitive quotation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-[#1E2A38] text-[#1E2A38] hover:bg-[#1E2A38] hover:text-white font-medium px-8"
            >
              <Link href="/about">Learn About Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
