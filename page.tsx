import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingBag, Heart, Leaf, Phone, MapPin, Star } from "lucide-react"
import Link from "next/link"

export default function Home() {
  const products = [
    {
      name: "Pure Natural Honey",
      description: "100% natural honey, locally sourced",
      price: "₵45",
      image: "/jar-of-golden-honey-on-wooden-table.jpg",
    },
    {
      name: "Fresh Homemade Bread",
      description: "Soft, warm bread baked daily",
      price: "₵8",
      image: "/fresh-artisan-bread-loaf-on-wooden-board.jpg",
    },
    {
      name: "Honey & Bread Combo",
      description: "Perfect pairing for your family",
      price: "₵50",
      image: "/bread-and-honey-jar-together-on-rustic-table.jpg",
    },
  ]

  const testimonials = [
    {
      name: "Ama Mensah",
      text: "The honey is so pure and delicious! My family loves it on our morning toast.",
      rating: 5,
    },
    {
      name: "Kwame Osei",
      text: "Best bread in Accra! Fresh every day and tastes amazing. Highly recommend!",
      rating: 5,
    },
    {
      name: "Abena Darko",
      text: "Natural products at affordable prices. Nann Honey & Bread is now our go-to!",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/fresh-bread-and-honey-on-rustic-wooden-table-with-.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#A47148]/40 to-[#F7B500]/30" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg text-balance">
            Pure Honey. Fresh Bread. Naturally Yours.
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 drop-shadow-md text-balance">
            Locally made, healthy, and 100% natural.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-[#F7B500] hover:bg-[#FFCA28] text-[#5D3A1A] font-semibold text-lg px-8 py-6"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              Shop Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/90 hover:bg-white text-[#A47148] border-2 border-white font-semibold text-lg px-8 py-6"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#A47148] mb-6 text-balance">Our Story</h2>
              <p className="text-lg text-[#5D3A1A] mb-4 leading-relaxed">
                Nann Honey & Bread was born from a passion for providing families with the purest, most natural food
                products. We believe that what you eat matters.
              </p>
              <p className="text-lg text-[#5D3A1A] mb-6 leading-relaxed">
                Every jar of honey is 100% natural, and every loaf of bread is baked fresh daily with love and care.
                We're committed to quality, purity, and freshness — bringing you healthy, affordable products straight
                from our kitchen to your table.
              </p>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Leaf className="h-6 w-6 text-[#F7B500]" />
                  <span className="text-[#5D3A1A] font-semibold">100% Natural</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="h-6 w-6 text-[#F7B500]" />
                  <span className="text-[#5D3A1A] font-semibold">Made with Love</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-6 w-6 text-[#F7B500]" />
                  <span className="text-[#5D3A1A] font-semibold">Premium Quality</span>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
              <img src="/artisan-baker-holding-fresh-bread-and-honey-jar.jpg" alt="Nann Honey & Bread" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 px-4 bg-[#FFF8E7]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-[#A47148] text-center mb-4">Our Products</h2>
          <p className="text-lg text-[#5D3A1A] text-center mb-12 text-balance">Fresh, natural, and made with care</p>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card
                key={index}
                className="overflow-hidden border-2 border-[#FFCA28] hover:shadow-xl transition-shadow bg-white"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-[#A47148] mb-2">{product.name}</h3>
                  <p className="text-[#5D3A1A] mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-[#F7B500]">{product.price}</span>
                    <Button className="bg-[#F7B500] hover:bg-[#FFCA28] text-[#5D3A1A] font-semibold">Buy Now</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-[#A47148] text-center mb-4">What Our Customers Say</h2>
          <p className="text-lg text-[#5D3A1A] text-center mb-12 text-balance">
            Join hundreds of happy families enjoying our products
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-[#FFF8E7] border-2 border-[#FFCA28]">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-[#F7B500] text-[#F7B500]" />
                    ))}
                  </div>
                  <p className="text-[#5D3A1A] mb-4 leading-relaxed">"{testimonial.text}"</p>
                  <p className="font-semibold text-[#A47148]">— {testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 bg-[#A47148]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Order Now</h2>
          <p className="text-xl text-[#FFF8E7] mb-8 text-balance">
            Get fresh bread and pure honey delivered to your doorstep
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
            <Link
              href="https://wa.me/233593225768"
              target="_blank"
              className="flex items-center gap-2 text-white hover:text-[#FFCA28] transition-colors"
            >
              <Phone className="h-6 w-6" />
              <span className="text-lg font-semibold">0593225768</span>
            </Link>
            <div className="flex items-center gap-2 text-white">
              <MapPin className="h-6 w-6" />
              <span className="text-lg">Kaneshie, Accra</span>
            </div>
          </div>

          <Button
            size="lg"
            className="bg-[#F7B500] hover:bg-[#FFCA28] text-[#5D3A1A] font-semibold text-lg px-8 py-6"
            asChild
          >
            <Link href="https://wa.me/233593225768" target="_blank">
              <Phone className="mr-2 h-5 w-5" />
              Order on WhatsApp
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#5D3A1A] text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-lg mb-2">© 2025 Nann Honey & Bread. All rights reserved.</p>
          <p className="text-[#FFCA28]">Pure Honey. Fresh Bread. Naturally Yours.</p>
        </div>
      </footer>
    </div>
  )
}
