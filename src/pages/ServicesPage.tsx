import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ServicesSection from '@/components/sections/Services'
import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

const ServicesPage = () => {
  return (
    <main>
      <Header />
      <div className="pt-32">
        <ServicesSection />
      </div>
      <section className="section-padding bg-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-8">
            Precisa de um Serviço Especializado?
          </h2>
          <p className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto">
            Além de energia solar, realizamos todo tipo de manutenção e reparo elétrico com garantia e segurança.
          </p>
          <Button variant="accent" size="lg" asChild>
            <a href="https://wa.me/5511978980279" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <Phone size={20} /> Falar com Especialista
            </a>
          </Button>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default ServicesPage
