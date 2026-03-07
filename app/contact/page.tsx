"use client"

import Link from "next/link"
import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Mail, 
  Phone, 
  MapPin,
  Upload,
  CheckCircle,
  Clock,
  ArrowRight
} from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: [
      "Plot 45, MIDC Industrial Area",
      "Pimpri-Chinchwad, Pune 411018",
      "Maharashtra, India"
    ]
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+91 20 2765 4321", "+91 98765 43210"]
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@vertexprecision.in", "quotes@vertexprecision.in"]
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Monday - Saturday", "9:00 AM - 6:00 PM IST"]
  },
]

const materials = [
  "Aluminum",
  "Stainless Steel",
  "Brass",
  "Mild Steel",
  "Copper",
  "Engineering Plastics",
  "Other"
]

const processes = [
  "CNC Milling",
  "CNC Turning",
  "Milling + Turning",
  "Prototype",
  "Production Batch",
  "Not Sure"
]

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#F7F7F5]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-[#1E2A38] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[#B08968] font-medium tracking-wide uppercase text-sm mb-4">
              Contact Us
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-poppins)] mb-6 text-balance">
              Request a Quote
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              Share your project requirements with us. Upload your drawings and 
              specifications, and our engineering team will provide a detailed quotation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)] mb-8">
                Get in Touch
              </h2>
              <div className="space-y-8">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="h-12 w-12 rounded-lg bg-[#B08968]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-6 w-6 text-[#B08968]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1E2A38] mb-1">
                        {item.title}
                      </h3>
                      {item.details.map((detail, dIndex) => (
                        <p key={dIndex} className="text-sm text-[#6B6F72]">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 rounded-xl overflow-hidden bg-[#E5E4E0] aspect-video flex items-center justify-center">
                <div className="text-center p-4">
                  <MapPin className="h-12 w-12 text-[#6B6F72] mx-auto mb-2" />
                  <p className="text-sm text-[#6B6F72]">
                    MIDC Industrial Area, Pune
                  </p>
                </div>
              </div>
            </div>

            {/* RFQ Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-8 md:p-10 border border-[#E5E4E0] shadow-sm">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="h-20 w-20 rounded-full bg-[#5A6A4F]/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="h-10 w-10 text-[#5A6A4F]" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)] mb-4">
                      Quote Request Received
                    </h2>
                    <p className="text-[#6B6F72] mb-8 max-w-md mx-auto">
                      Thank you for your inquiry. Our engineering team will review 
                      your requirements and respond within 24-48 business hours.
                    </p>
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                      className="border-2 border-[#1E2A38] text-[#1E2A38] hover:bg-[#1E2A38] hover:text-white"
                    >
                      Submit Another Request
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold text-[#1E2A38] font-[family-name:var(--font-poppins)] mb-2">
                        Request for Quote
                      </h2>
                      <p className="text-[#6B6F72]">
                        Fill out the form below with your project details. All fields marked with * are required.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Contact Information */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-[#1E2A38] font-[family-name:var(--font-poppins)]">
                          Contact Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Name *</Label>
                            <Input
                              id="name"
                              placeholder="Your full name"
                              required
                              className="border-[#E5E4E0] focus:border-[#B08968] focus:ring-[#B08968]"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="company">Company Name *</Label>
                            <Input
                              id="company"
                              placeholder="Your company name"
                              required
                              className="border-[#E5E4E0] focus:border-[#B08968] focus:ring-[#B08968]"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Email *</Label>
                            <Input
                              id="email"
                              type="email"
                              placeholder="your@email.com"
                              required
                              className="border-[#E5E4E0] focus:border-[#B08968] focus:ring-[#B08968]"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number *</Label>
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="+91 XXXXX XXXXX"
                              required
                              className="border-[#E5E4E0] focus:border-[#B08968] focus:ring-[#B08968]"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Project Details */}
                      <div className="space-y-4 pt-4 border-t border-[#E5E4E0]">
                        <h3 className="text-lg font-semibold text-[#1E2A38] font-[family-name:var(--font-poppins)]">
                          Project Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="material">Material Type *</Label>
                            <Select required>
                              <SelectTrigger className="border-[#E5E4E0]">
                                <SelectValue placeholder="Select material" />
                              </SelectTrigger>
                              <SelectContent>
                                {materials.map((material) => (
                                  <SelectItem key={material} value={material.toLowerCase().replace(' ', '-')}>
                                    {material}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="quantity">Quantity Required *</Label>
                            <Input
                              id="quantity"
                              placeholder="e.g., 100 pieces"
                              required
                              className="border-[#E5E4E0] focus:border-[#B08968] focus:ring-[#B08968]"
                            />
                          </div>
                          <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="process">Machining Process *</Label>
                            <Select required>
                              <SelectTrigger className="border-[#E5E4E0]">
                                <SelectValue placeholder="Select process" />
                              </SelectTrigger>
                              <SelectContent>
                                {processes.map((process) => (
                                  <SelectItem key={process} value={process.toLowerCase().replace(' ', '-')}>
                                    {process}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>

                      {/* File Upload */}
                      <div className="space-y-4 pt-4 border-t border-[#E5E4E0]">
                        <h3 className="text-lg font-semibold text-[#1E2A38] font-[family-name:var(--font-poppins)]">
                          Upload Design Files
                        </h3>
                        <div className="border-2 border-dashed border-[#E5E4E0] rounded-lg p-8 text-center hover:border-[#B08968] transition-colors">
                          <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            accept=".step,.stp,.iges,.igs,.pdf,.dwg,.dxf"
                            onChange={handleFileChange}
                          />
                          <label htmlFor="file-upload" className="cursor-pointer">
                            <Upload className="h-10 w-10 text-[#6B6F72] mx-auto mb-4" />
                            {fileName ? (
                              <p className="text-[#1E2A38] font-medium">{fileName}</p>
                            ) : (
                              <>
                                <p className="text-[#1E2A38] font-medium mb-1">
                                  Click to upload or drag and drop
                                </p>
                                <p className="text-sm text-[#6B6F72]">
                                  STEP, IGES, PDF, DWG, DXF (Max 25MB)
                                </p>
                              </>
                            )}
                          </label>
                        </div>
                      </div>

                      {/* Additional Notes */}
                      <div className="space-y-2 pt-4 border-t border-[#E5E4E0]">
                        <Label htmlFor="notes">Additional Notes</Label>
                        <Textarea
                          id="notes"
                          placeholder="Any additional requirements, tolerances, surface finish specifications, or special instructions..."
                          rows={4}
                          className="border-[#E5E4E0] focus:border-[#B08968] focus:ring-[#B08968]"
                        />
                      </div>

                      {/* Submit Button */}
                      <div className="pt-4">
                        <Button
                          type="submit"
                          size="lg"
                          className="w-full bg-[#B08968] hover:bg-[#9A7555] text-white font-medium"
                        >
                          Request Quote
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                        <p className="text-xs text-[#6B6F72] text-center mt-4">
                          By submitting this form, you agree to our terms and privacy policy.
                        </p>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="py-16 bg-[#F5F3EE]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-[#1E2A38] rounded-2xl p-8 md:p-12">
            <div>
              <h2 className="text-2xl font-bold text-white font-[family-name:var(--font-poppins)] mb-2">
                Prefer to Talk?
              </h2>
              <p className="text-gray-300">
                Call us directly for immediate assistance with your machining requirements.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-[#B08968] hover:bg-[#9A7555] text-white font-medium px-8"
              >
                <a href="tel:+912027654321">
                  <Phone className="mr-2 h-5 w-5" />
                  +91 20 2765 4321
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-[#1E2A38] font-medium px-8 bg-transparent"
              >
                <a href="mailto:quotes@vertexprecision.in">
                  <Mail className="mr-2 h-5 w-5" />
                  Email Us
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
