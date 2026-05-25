import { BadgeDollarSign, Leaf, Home, Award } from 'lucide-react'

const Benefits = () => {
  const benefits = [
    {
      title: "Economia Real",
      description: "Reduza sua conta de luz em até 95% e proteja-se contra os aumentos constantes das tarifas energéticas.",
      icon: <BadgeDollarSign size={32} />
    },
    {
      title: "Sustentabilidade",
      description: "Gere energia limpa e renovável, reduzindo drasticamente a pegada de carbono da sua propriedade.",
      icon: <Leaf size={32} />
    },
    {
      title: "Valorização do Imóvel",
      description: "Estudos comprovam que imóveis com energia solar são valorizados em média 10% a mais no mercado.",
      icon: <Home size={32} />
    },
    {
      title: "Baixa Manutenção",
      description: "Os sistemas fotovoltaicos são extremamente duráveis e exigem o mínimo de manutenção ao longo dos anos.",
      icon: <Award size={32} />
    }
  ]

  return (
    <section className="section-padding bg-primary text-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-accent font-bold mb-4">Vantagens Exclusivas</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
              Por que investir em <br />
              Energia Solar agora?
            </h3>
            <p className="text-xl text-slate-200 mb-10 leading-relaxed">
              O sol é uma fonte inesgotável de energia. Com o avanço da tecnologia e os incentivos atuais, nunca foi tão vantajoso produzir sua própria eletricidade.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <div className="text-accent shrink-0">{benefit.icon}</div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{benefit.title}</h4>
                    <p className="text-slate-300 text-sm">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=1000&auto=format&fit=crop"
              alt="Painéis solares modernos"
              className="rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-8 -left-8 bg-accent text-slate-900 p-8 rounded-2xl shadow-xl hidden md:block max-w-[200px]">
              <p className="text-4xl font-extrabold mb-1">25+</p>
              <p className="font-bold text-sm leading-tight">Anos de Vida Útil dos Painéis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Benefits
