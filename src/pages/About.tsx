import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Sun, CheckCircle2 } from 'lucide-react'

const About = () => {
  return (
    <main>
      <Header />
      <div className="pt-32 pb-16 bg-slate-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-8">
                Compromisso com o <br />
                <span className="text-primary">Futuro Energético</span>
              </h1>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                A ANEV Energia Solar nasceu com a missão de democratizar o acesso à energia limpa e renovável. Com anos de experiência no setor elétrico, consolidamos nossa expertise em projetos fotovoltaicos de alta performance.
              </p>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                Nossa equipe é composta por engenheiros e técnicos altamente qualificados, focados em entregar não apenas economia, mas segurança e durabilidade para nossos clientes.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Projetos Personalizados",
                  "Equipe Especializada",
                  "Suporte Pós-Venda",
                  "Materiais Premium",
                  "Agilidade na Entrega",
                  "Foco em Resultado"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 font-semibold text-slate-700">
                    <CheckCircle2 className="text-secondary" size={20} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop"
                alt="Nossa equipe"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md p-12 rounded-full border border-white/20">
                <Sun className="text-accent animate-pulse" size={80} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}

export default About
