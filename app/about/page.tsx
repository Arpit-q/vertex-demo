import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { 
  ArrowRight, 
  Target,
  Shield,
  Users,
  Clock,
  Award,
  Cog,
  CheckCircle
} from "lucide-react"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us | Vertex Precision Components",
  description: "Learn about Vertex Precision Components - a leading CNC machining company in Pune, India with 8+ years of manufacturing excellence.",
}

const milestones = [
  { year: "2016", event: "Company founded in Pune, Maharashtra" },
  { year: "2018", event: "Expanded to 4 CNC machines" },
  { year: "2020", event: "Achieved ISO 9001 quality practices" },
  { year: "2022", event: "Expanded facility, added 4 more machines" },
  { year: "2024", event: "40+ engineering clients served" },
]

const values = [
  {
    icon: Target,
    title: "Precision",
    description: "We are committed to achieving the highest levels of dimensional accuracy in every component we manufacture."
  },
  {
    icon: Shield,
    title: "Quality",
    description: "Every part undergoes rigorous inspection to ensure it meets your specifications and our quality standards."
  },
  {
    icon: Users,
    title: "Partnership",
    description: "We work closely with our clients, understanding their needs and providing engineering support throughout the process."
  },
  {
    icon: Clock,
    title: "Reliability",
    description: "On-time delivery and consistent quality are the foundations of our long-term client relationships."
  },
]

const stats = [
  { value: "8+", label: "Years in Business" },
  { value: "40+", label: "Engineering Clients" },
  { value: "8", label: "CNC Machines" },
  { value: "15+", label: "Skilled Team Members" },
]

const capabilities = [
  "CNC Milling (3-axis & 4-axis)",
  "CNC Turning",
  "Prototype Development",
  "Production Machining",
  "Secondary Operations",
  "Surface Finishing"
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F7F7F5]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-[#1E2A38] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm mb-4">
                About Us
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-poppins)] mb-6 text-balance">
                Precision Engineering Since 2016
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed">
                Vertex Precision Components is a CNC machining company based in Pune, India. 
                We specialize in precision manufacturing for automotive, industrial machinery, 
                automation, and electronics industries.
              </p>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-[#2A3A4A] rounded-xl p-6 text-center">
                  <p className="text-4xl font-bold text-[#B08968] font-[family-name:var(--font-poppins)]">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-400 mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 lg:py-28 bg-[#F7F7F5]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm mb-4">
                Our Story
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)] mb-6 text-balance">
                Built on Engineering Excellence
              </h2>
              <div className="space-y-4 text-[#6B6F72] leading-relaxed">
                <p>
                  Founded in 2016, Vertex Precision Components began with a simple mission: 
                  to provide reliable, precision CNC machining services to engineering companies 
                  in western India. Starting with just two CNC machines, we focused on building 
                  a reputation for quality and on-time delivery.
                </p>
                <p>
                  Over the years, we have grown into a capable precision machining facility 
                  with 8 CNC machines, a skilled team of technicians, and a client base spanning 
                  automotive, industrial, and electronics sectors.
                </p>
                <p>
                  Today, we serve over 40 engineering clients, delivering everything from 
                  single prototypes to medium-scale production batches. Our commitment to 
                  precision and customer satisfaction remains at the heart of everything we do.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-xl p-8 border border-[#E5E4E0]">
              <h3 className="text-lg font-semibold text-[#1E2A38] mb-6 font-[family-name:var(--font-poppins)]">
                Our Journey
              </h3>
              <div className="space-y-6">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-16">
                      <span className="text-[#B08968] font-bold">{milestone.year}</span>
                    </div>
                    <div className="flex-1 pb-6 border-l-2 border-[#E5E4E0] pl-4 -mt-1 last:pb-0">
                      <div className="absolute -ml-6 mt-1 h-3 w-3 rounded-full bg-[#B08968]" />
                      <p className="text-[#1E2A38]">{milestone.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-[#F5F3EE]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm mb-4">
              Our Values
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)] text-balance">
              What Drives Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-8 border border-[#E5E4E0] text-center">
                <div className="h-14 w-14 rounded-xl bg-[#1E2A38] flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#1E2A38] mb-3 font-[family-name:var(--font-poppins)]">
                  {value.title}
                </h3>
                <p className="text-[#6B6F72] text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility & Capabilities */}
      <section className="py-20 lg:py-28 bg-[#F7F7F5]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Facility Visual */}
            <div className="relative">
              <div className="bg-gradient-to-br from-[#1E2A38] to-[#2A3A4A] rounded-2xl aspect-[4/3] flex items-center justify-center overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: 'linear-gradient(#6B6F72 1px, transparent 1px), linear-gradient(90deg, #6B6F72 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }} />
                <div className="relative text-center p-8">
                  <div className="h-20 w-20 rounded-full bg-[#B08968]/20 flex items-center justify-center mx-auto mb-6">
                    <Cog className="h-10 w-10 text-[#B08968]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-poppins)] mb-2">
                    Our Facility
                  </h3>
                  <p className="text-gray-400">
                    MIDC Industrial Area, Pune
                  </p>
                </div>
              </div>
            </div>

            {/* Capabilities List */}
            <div>
              <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm mb-4">
                Manufacturing Facility
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)] mb-6 text-balance">
                Equipped for Precision
              </h2>
              <p className="text-[#6B6F72] leading-relaxed mb-8">
                Our facility in Pune is equipped with modern CNC machines and measuring 
                instruments to deliver precision components. We maintain a clean, organized 
                workspace focused on quality and efficiency.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-[#B08968]/10 flex items-center justify-center">
                    <Cog className="h-6 w-6 text-[#B08968]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1E2A38]">8 CNC Machines</p>
                    <p className="text-sm text-[#6B6F72]">Milling and turning centers</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-[#B08968]/10 flex items-center justify-center">
                    <Award className="h-6 w-6 text-[#B08968]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1E2A38]">Quality Equipment</p>
                    <p className="text-sm text-[#6B6F72]">Calibrated measuring instruments</p>
                  </div>
                </div>
              </div>

              <h4 className="font-semibold text-[#1E2A38] mb-4">Our Capabilities:</h4>
              <div className="grid grid-cols-2 gap-3">
                {capabilities.map((capability, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-[#5A6A4F]" />
                    <span className="text-sm text-[#1E2A38]">{capability}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28 bg-[#1E2A38]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm mb-4">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-[family-name:var(--font-poppins)] text-balance">
              Your Reliable Machining Partner
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="h-16 w-16 rounded-full bg-[#B08968]/20 flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8 text-[#B08968]" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-[family-name:var(--font-poppins)]">
                Precision Focus
              </h3>
              <p className="text-gray-400">
                We specialize in precision machining, maintaining tight tolerances 
                that meet demanding engineering requirements.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="h-16 w-16 rounded-full bg-[#B08968]/20 flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-[#B08968]" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-[family-name:var(--font-poppins)]">
                Experienced Team
              </h3>
              <p className="text-gray-400">
                Our skilled technicians and engineers bring years of experience 
                to every project we undertake.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="h-16 w-16 rounded-full bg-[#B08968]/20 flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-[#B08968]" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-[family-name:var(--font-poppins)]">
                Timely Delivery
              </h3>
              <p className="text-gray-400">
                We understand production schedules and work to deliver 
                your components on time, every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-[#F5F3EE]">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)] mb-6 text-balance">
            Ready to Work Together?
          </h2>
          <p className="text-lg text-[#6B6F72] mb-8 max-w-2xl mx-auto">
            Get in touch with our team to discuss your machining requirements. 
            We are here to help you bring your engineering projects to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[#B08968] hover:bg-[#9A7555] text-white font-medium px-8"
            >
              <Link href="/contact">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-[#1E2A38] text-[#1E2A38] hover:bg-[#1E2A38] hover:text-white font-medium px-8"
            >
              <Link href="/capabilities">View Capabilities</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
