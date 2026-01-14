import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Printer, Palette, Truck, Phone, Mail } from "lucide-react";

export default function WonderPrintssWebsite() {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Wonder Printss
        </motion.h1>
        <p className="text-lg md:text-xl max-w-2xl mb-6">
          High-quality printing solutions for businesses, brands, and individuals.
        </p>
        <Button className="rounded-2xl px-6 py-3 text-lg shadow-lg">Get a Quote</Button>
      </section>

      {/* Services */}
      <section className="p-8 md:p-16 bg-gray-50">
        <h2 className="text-3xl font-semibold text-center mb-10">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6 text-center">
              <Printer className="mx-auto mb-4" size={40} />
              <h3 className="text-xl font-medium mb-2">Offset & Digital Printing</h3>
              <p>Visiting cards, brochures, flyers, catalogs, books, and more.</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6 text-center">
              <Palette className="mx-auto mb-4" size={40} />
              <h3 className="text-xl font-medium mb-2">Design & Branding</h3>
              <p>Creative designs that represent your brand perfectly.</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6 text-center">
              <Truck className="mx-auto mb-4" size={40} />
              <h3 className="text-xl font-medium mb-2">Bulk & On-Time Delivery</h3>
              <p>Reliable printing with fast and secure delivery.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* About */}
      <section className="p-8 md:p-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">About Wonder Printss</h2>
          <p className="text-lg">
            Wonder Printss is committed to delivering premium-quality printing
            services with precision, affordability, and reliability. We combine
            modern technology with years of industry experience to bring your
            ideas to life.
          </p>
        </div>
      </section>

      {/* Online Order */}
      <section className="p-8 md:p-16 bg-gray-100">
        <h2 className="text-3xl font-semibold text-center mb-10">Place an Online Order</h2>
        <div className="max-w-3xl mx-auto">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <form className="grid gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="border rounded-xl p-3"
                  required
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="border rounded-xl p-3"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="border rounded-xl p-3"
                  required
                />
                <select className="border rounded-xl p-3" required>
                  <option value="">Select Product</option>
                  <option>Visiting Cards</option>
                  <option>Brochures / Flyers</option>
                  <option>Catalogs</option>
                  <option>Books</option>
                  <option>Posters</option>
                  <option>Custom Printing</option>
                </select>
                <input
                  type="number"
                  placeholder="Quantity"
                  className="border rounded-xl p-3"
                  required
                />
                <textarea
                  placeholder="Order Details (Size, paper, color, finishing, etc.)"
                  className="border rounded-xl p-3"
                  rows={4}
                ></textarea>
                <Button className="rounded-xl text-lg">Submit Order</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="p-6 text-center bg-gray-900 text-gray-300">
        <p>© {new Date().getFullYear()} Wonder Printss. All rights reserved.</p>
      </footer>
    </div>
  );
}
