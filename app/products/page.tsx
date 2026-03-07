import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Upload, Layers } from "lucide-react"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sample Parts & Products | Vertex Precision Components",
  description: "View our gallery of precision-machined sample parts including automotive components, industrial machinery parts, and custom engineering solutions.",
}

const sampleParts = [
  {
    id: 1,
    name: "Aluminum Mounting Bracket",
    material: "Aluminum 6061-T6",
    industry: "Automotive",
    process: "CNC Milling",
    description: "Precision-machined mounting bracket for automotive sensor applications.",
    color: "from-gray-200 to-gray-300"
  },
  {
    id: 2,
    name: "Stainless Steel Shaft",
    material: "SS 304",
    industry: "Industrial Machinery",
    process: "CNC Turning",
    description: "High-precision shaft with keyway and threading for motor coupling.",
    color: "from-gray-300 to-gray-400"
  },
  {
    id: 3,
    name: "Precision Housing",
    material: "Aluminum 7075",
    industry: "Automation",
    process: "CNC Milling",
    description: "Complex housing with internal pockets and mounting features.",
    color: "from-gray-200 to-gray-300"
  },
  {
    id: 4,
    name: "Brass Connector Block",
    material: "Brass C360",
    industry: "Electronics",
    process: "CNC Milling + Turning",
    description: "Electrical connector block with precision-machined contact surfaces.",
    color: "from-amber-200 to-amber-300"
  },
  {
    id: 5,
    name: "Drive Coupling",
    material: "Mild Steel",
    industry: "Industrial Machinery",
    process: "CNC Turning",
    description: "Hardened drive coupling with spline profile for power transmission.",
    color: "from-gray-400 to-gray-500"
  },
  {
    id: 6,
    name: "Heat Sink Assembly",
    material: "Aluminum 6063",
    industry: "Electronics",
    process: "CNC Milling",
    description: "Finned heat sink with mounting holes and thermal interface surface.",
    color: "from-gray-200 to-gray-300"
  },
  {
    id: 7,
    name: "Valve Body",
    material: "SS 316",
    industry: "Industrial",
    process: "CNC Milling + Turning",
    description: "Precision valve body with internal passages and sealing surfaces.",
    color: "from-gray-300 to-gray-400"
  },
  {
    id: 8,
    name: "Motor End Cap",
    material: "Aluminum 6061-T6",
    industry: "Automation",
    process: "CNC Turning + Milling",
    description: "Motor end cap with bearing seat and mounting pattern.",
    color: "from-gray-200 to-gray-300"
  },
  {
    id: 9,
    name: "Copper Bus Bar",
    material: "Copper C110",
    industry: "Electronics",
    process: "CNC Milling",
    description: "High-conductivity bus bar for power distribution applications.",
    color: "from-orange-200 to-orange-300"
  },
]

const categories = [
  { name: "All Parts", count: 9 },
  { name: "Automotive", count: 1 },
  { name: "Industrial Machinery", count: 2 },
  { name: "Automation", count: 2 },
  { name: "Electronics", count: 3 },
  { name: "Industrial", count: 1 },
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-[#F7F7F5]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-[#1E2A38] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm mb-4">
              Sample Parts Gallery
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-poppins)] mb-6 text-balance">
              Precision-Machined Components
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              Browse our gallery of sample parts showcasing our CNC machining capabilities. 
              These examples demonstrate the quality and precision we bring to every project.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#E5E4E0] bg-white sticky top-[73px] z-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex overflow-x-auto py-4 gap-3">
            {categories.map((category) => (
              <button
                key={category.name}
                className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors
                  first:bg-[#1E2A38] first:text-white
                  bg-[#F0EFEC] text-[#6B6F72] hover:bg-[#E5E4E0]"
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Parts Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sampleParts.map((part) => (
              <div
                key={part.id}
                className="group bg-white rounded-xl border border-[#E5E4E0] overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Part Visual */}
                <div className={`aspect-[4/3] bg-gradient-to-br ${part.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-24 w-24 rounded-full bg-white/30 flex items-center justify-center">
                      <Layers className="h-12 w-12 text-gray-700/60" />
                    </div>
                  </div>
                  {/* Grid overlay */}
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }} />
                </div>

                {/* Part Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="text-lg font-semibold text-[#1E2A38] font-[family-name:var(--font-poppins)]">
                      {part.name}
                    </h3>
                    <span className="flex-shrink-0 px-2 py-1 bg-[#5A6A4F]/10 text-[#5A6A4F] text-xs font-medium rounded">
                      {part.industry}
                    </span>
                  </div>
                  <p className="text-sm text-[#6B6F72] mb-4 line-clamp-2">
                    {part.description}
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#6B6F72]">Material</span>
                      <span className="font-medium text-[#1E2A38]">{part.material}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B6F72]">Process</span>
                      <span className="font-medium text-[#1E2A38]">{part.process}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Parts CTA */}
      <section className="py-20 lg:py-28 bg-[#F5F3EE]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="bg-[#1E2A38] rounded-2xl p-8 md:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white font-[family-name:var(--font-poppins)] mb-6 text-balance">
                  Need Custom Parts?
                </h2>
                <p className="text-gray-300 leading-relaxed mb-8">
                  Upload your design files and specifications for a detailed quotation. 
                  We work with various file formats including STEP, IGES, DWG, and PDF.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-[#B08968] hover:bg-[#9A7555] text-white font-medium px-8"
                  >
                    <Link href="/contact">
                      <Upload className="mr-2 h-5 w-5" />
                      Upload Drawings
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white hover:text-[#1E2A38] font-medium px-8 bg-transparent"
                  >
                    <Link href="/capabilities">View Capabilities</Link>
                  </Button>
                </div>
              </div>
              
              <div className="hidden lg:block">
                <div className="bg-[#2A3A4A] rounded-xl p-8 border border-gray-700">
                  <h3 className="text-white font-semibold mb-4 font-[family-name:var(--font-poppins)]">
                    Supported File Formats
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {['STEP', 'IGES', 'DWG', 'PDF', 'DXF', 'SAT'].map((format) => (
                      <div key={format} className="flex items-center gap-3 text-gray-300">
                        <div className="h-8 w-8 rounded bg-[#B08968]/20 flex items-center justify-center text-xs font-bold text-[#B08968]">
                          {format.slice(0, 3)}
                        </div>
                        <span className="text-sm">.{format.toLowerCase()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
