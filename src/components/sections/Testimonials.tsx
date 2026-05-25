import { Star, Quote } from 'lucide-react'

const Testimonials = () => {
  const reviews = [
    {
      name: "Ricardo Oliveira",
      role: "Residencial",
      text: "Minha conta caiu de R$ 450 para R$ 35 após a instalação. O atendimento da ANEV foi impecável do projeto à execução.",
      stars: 5
    },
    {
      name: "Maria Silva",
      role: "Comercial",
      text: "Excelente serviço de manutenção. Meus painéis estavam com baixa performance e agora voltaram ao 100%. Recomendo muito!",
      stars: 5
    },
    {
      name: "Carlos Eduardo",
      role: "Reparos Elétricos",
      text: "Tive um problema sério no quadro de luz e resolveram em tempo recorde. Muito profissionais e educados.",
      stars: 5
    }
  ]

  return (
    <section className="section-padding bg-slate-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-accent fill-accent" size={24} />
            ))}
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
            O que nossos <span className="text-primary">Clientes Dizem</span>
          </h2>
          <p className="text-lg text-slate-600">
            Orgulho de ser uma empresa com avaliação máxima no Google e centenas de clientes satisfeitos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative">
              <Quote className="text-primary/10 absolute top-6 right-8" size={48} />
              <p className="text-slate-600 mb-6 relative z-10 italic">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center text-primary font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{review.name}</h4>
                  <p className="text-slate-500 text-sm">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
