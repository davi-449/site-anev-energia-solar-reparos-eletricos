import { Sun, ShieldCheck, Wrench, Zap, CheckCircle2 } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

const Services = () => {
  const services = [
    {
      title: "Instalação de Painéis Solares",
      description: "Projetos completos e personalizados para sua residência ou empresa, garantindo máxima eficiência energética.",
      icon: <Sun className="text-accent" size={40} />,
      features: ["Engenharia de precisão", "Equipamentos premium", "Garantia de performance"]
    },
    {
      title: "Manutenção Preventiva",
      description: "Limpeza e revisão técnica periódica para manter seu sistema solar operando sempre com 100% de capacidade.",
      icon: <ShieldCheck className="text-secondary" size={40} />,
      features: ["Limpeza profissional", "Vistoria técnica", "Ajustes de segurança"]
    },
    {
      title: "Reparos Elétricos",
      description: "Serviços elétricos especializados para resolver qualquer problema em sua rede, com agilidade e total segurança.",
      icon: <Wrench className="text-primary" size={40} />,
      features: ["Quadro de energia", "Troca de fiação", "Aterramento e DR"]
    }
  ]

  return (
    <section id="servicos" className="section-padding bg-slate-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary text-lg font-bold uppercase tracking-wider mb-3">Nossos Serviços</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
            Soluções Completas para sua <span className="text-primary">Independência Energética</span>
          </h3>
          <p className="text-lg text-slate-600">
            Combinamos engenharia de ponta com atendimento personalizado para entregar os melhores resultados em economia e segurança.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-none shadow-xl hover:-translate-y-2 duration-300">
              <CardHeader className="space-y-4">
                <div className="bg-slate-100 w-16 h-16 rounded-2xl flex items-center justify-center">
                  {service.icon}
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-slate-700 font-medium">
                      <CheckCircle2 size={18} className="text-secondary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
