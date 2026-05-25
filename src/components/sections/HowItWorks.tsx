import { ClipboardList, Settings, TrendingDown, ArrowRight } from 'lucide-react'

const HowItWorks = () => {
  const steps = [
    {
      title: "Avaliação Gratuita",
      description: "Analisamos sua conta de luz e as condições do seu telhado para dimensionar o sistema ideal.",
      icon: <ClipboardList size={32} />,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Instalação Técnica",
      description: "Nossa equipe de engenheiros realiza a instalação com precisão e segurança em poucos dias.",
      icon: <Settings size={32} />,
      color: "bg-green-100 text-green-600"
    },
    {
      title: "Economia Imediata",
      description: "Seu sistema entra em operação e você começa a economizar até 95% já no primeiro mês.",
      icon: <TrendingDown size={32} />,
      color: "bg-yellow-100 text-yellow-600"
    }
  ]

  return (
    <section id="como-funciona" className="section-padding bg-white overflow-hidden">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900">
            Como funciona a sua <span className="text-secondary">Jornada de Economia</span>
          </h2>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center group">
                <div className={`w-20 h-20 rounded-full ${step.color} flex items-center justify-center mb-8 border-4 border-white shadow-xl transition-transform group-hover:scale-110 duration-300`}>
                  {step.icon}
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 w-full">
                  <span className="text-slate-300 font-bold text-5xl absolute -top-4 -right-2 opacity-20">{index + 1}</span>
                  <h4 className="text-xl font-bold mb-4">{step.title}</h4>
                  <p className="text-slate-600">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center py-4">
                    <ArrowRight className="text-slate-300 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
