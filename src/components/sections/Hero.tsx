import { Button } from '@/components/ui/button'
import { Phone, ArrowRight, Zap } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2000&auto=format&fit=crop"
          alt="Painéis solares em telhado"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-2xl text-white space-y-8 animate-in fade-in slide-in-from-left duration-700">
          <div className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 px-4 py-2 rounded-full text-secondary font-semibold text-sm backdrop-blur-sm">
            <Zap size={16} />
            Especialistas em Energia Solar
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Economize na <br />
            <span className="text-accent">Conta de Luz</span> com Energia Solar
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-200 font-medium max-w-xl">
            Reduza seus custos em até 95% e contribua para um futuro mais sustentável com as melhores soluções em painéis fotovoltaicos e reparos elétricos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button variant="accent" size="lg" className="w-full sm:w-auto" asChild>
              <a href="https://wa.me/5511978980279" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Phone size={20} /> Solicitar Orçamento Grátis
              </a>
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-slate-900" asChild>
              <a href="#servicos" className="flex items-center gap-2">
                Conhecer Nossos Serviços <ArrowRight size={20} />
              </a>
            </Button>
          </div>

          <div className="flex items-center gap-6 pt-8 border-t border-white/20">
            <div>
              <p className="text-3xl font-bold text-accent">5.0</p>
              <p className="text-sm text-slate-300">Avaliação no Google</p>
            </div>
            <div className="w-px h-12 bg-white/20"></div>
            <div>
              <p className="text-3xl font-bold text-accent">+500</p>
              <p className="text-sm text-slate-300">Instalações Realizadas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
