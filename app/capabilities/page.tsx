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
  ArrowRight,
  CheckCircle,
  Ruler,
  Target,
  Gauge
} from "lucide-react"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "CNC Machining Capabilities | Vertex Precision Components",
  description: "Explore our comprehensive CNC machining capabilities including milling, turning, prototype development, and production machining services.",
}

const capabilities = [
  {
    id: "cnc-milling",
    icon: Cog,
    title: "CNC Milling",
    subtitle: "3-Axis & 4-Axis Precision Milling",
    description: "Our CNC milling services deliver complex geometries with exceptional precision. Using state-of-the-art 3-axis and 4-axis machining centers, we produce components with tight tolerances for diverse industrial applications.",
    features: [
      "Complex 3D contours and pockets",
      "Precision slots and channels",
      "Threaded holes and mounting surfaces",
      "Surface finishing up to Ra 0.8",
      "Tolerances to ±0.01mm"
    ],
    specs: {
      "Max Work Size": "600 x 400 x 400mm",
      "Spindle Speed": "Up to 12,000 RPM",
      "Positioning Accuracy": "±0.005mm"
    }
  },
  {
    id: "cnc-turning",
    icon: CircleDot,
    title: "CNC Turning",
    subtitle: "Precision Lathe Operations",
    description: "Our CNC turning capabilities produce cylindrical components with excellent concentricity and surface finish. From simple shafts to complex turned parts, we deliver consistent quality across all batch sizes.",
    features: [
      "External and internal turning",
      "Threading (metric and imperial)",
      "Grooving and parting",
      "Boring and facing operations",
      "Live tooling capabilities"
    ],
    specs: {
      "Max Turning Diameter": "300mm",
      "Max Part Length": "500mm",
      "Chuck Capacity": "250mm"
    }
  },
  {
    id: "prototype",
    icon: Layers,
    title: "Prototype Development",
    subtitle: "Rapid Prototyping Services",
    description: "Transform your designs into functional prototypes quickly. Our rapid prototyping services help you validate designs, test functionality, and make improvements before committing to full production.",
    features: [
      "Quick turnaround times",
      "Design feedback and optimization",
      "Material selection guidance",
      "Single piece to small batch",
      "CAD/CAM programming support"
    ],
    specs: {
      "Typical Lead Time": "3-7 working days",
      "File Formats": "STEP, IGES, DWG, PDF",
      "Consultation": "Free design review"
    }
  },
  {
    id: "production",
    icon: Factory,
    title: "Production Machining",
    subtitle: "Small to Medium Batch Production",
    description: "Our production machining services deliver consistent quality across batch runs. With efficient programming and optimized toolpaths, we ensure cost-effective manufacturing without compromising precision.",
    features: [
      "Batch sizes from 10 to 5000 pieces",
      "Consistent quality across batches",
      "In-process inspection",
      "Material traceability",
      "Scheduled delivery options"
    ],
    specs: {
      "Batch Capacity": "Up to 5000 pcs/order",
      "Quality Control": "100% inspection available",
      "Lead Time": "Based on complexity"
    }
  },
  {
    id: "secondary",
    icon: Wrench,
    title: "Secondary Operations",
    subtitle: "Finishing & Value-Added Services",
    description: "Complete your parts with our range of secondary operations. From surface treatments to assembly, we provide comprehensive finishing services to deliver ready-to-use components.",
    features: [
      "Drilling and tapping",
      "Deburring and edge breaking",
      "Surface grinding",
      "Polishing and brushing",
      "Anodizing coordination"
    ],
    specs: {
      "Surface Finish": "Up to mirror polish",
      "Heat Treatment": "Via trusted partners",
      "Coating Options": "Multiple available"
    }
  },
]

const equipmentHighlights = [
  { icon: Target, label: "Precision", value: "±0.01mm" },
  { icon: Gauge, label: "Machines", value: "8 CNC" },
  { icon: Ruler, label: "Max Size", value: "600mm" },
]

export default function CapabilitiesPage() {
  return (
    <div className="min-h-screen bg-[#F7F7F5]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-[#1E2A38] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm mb-4">
              Our Capabilities
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-poppins)] mb-6 text-balance">
              Comprehensive CNC Machining Services
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              From precision milling to production runs, we offer a complete range of 
              CNC machining services to meet your engineering requirements.
            </p>
            <div className="flex flex-wrap gap-8">
              {equipmentHighlights.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-[#B08968]/20 flex items-center justify-center">
                    <item.icon className="h-6 w-6 text-[#B08968]" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white font-[family-name:var(--font-poppins)]">
                      {item.value}
                    </p>
                    <p className="text-sm text-gray-400">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities List */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="space-y-20">
            {capabilities.map((capability, index) => (
              <div 
                key={capability.id}
                id={capability.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-14 w-14 rounded-lg bg-[#1E2A38] flex items-center justify-center">
                      <capability.icon className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)]">
                        {capability.title}
                      </h2>
                      <p className="text-[#B08968] font-medium">{capability.subtitle}</p>
                    </div>
                  </div>
                  
                  <p className="text-[#6B6F72] leading-relaxed mb-6">
                    {capability.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {capability.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-[#5A6A4F] flex-shrink-0" />
                        <span className="text-[#1E2A38]">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    className="bg-[#B08968] hover:bg-[#9A7555] text-white font-medium"
                  >
                    <Link href="/contact">
                      Request Quote for {capability.title}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>

                {/* Specs Card */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="bg-white rounded-xl p-8 border border-[#E5E4E0] shadow-sm">
                    <h3 className="text-lg font-semibold text-[#1E2A38] mb-6 font-[family-name:var(--font-poppins)]">
                      Technical Specifications
                    </h3>
                    <div className="space-y-4">
                      {Object.entries(capability.specs).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center py-3 border-b border-[#E5E4E0] last:border-0">
                          <span className="text-[#6B6F72]">{key}</span>
                          <span className="font-semibold text-[#1E2A38]">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-[#F5F3EE]">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)] mb-6 text-balance">
            Have a Project in Mind?
          </h2>
          <p className="text-lg text-[#6B6F72] mb-8 max-w-2xl mx-auto">
            Share your drawings and specifications with us. Our engineering team 
            will review your requirements and provide a detailed quotation.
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
