import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Phone, Mail, Clock } from 'lucide-react'

const ContactForm = () => {
  return (
    <section id="contato" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-primary font-bold mb-4 uppercase tracking-wider">Fale Conosco</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
              Pronto para começar a <br />
              <span className="text-secondary">Economizar Dinheiro?</span>
            </h3>
            <p className="text-lg text-slate-600 mb-10">
              Preencha o formulário ou entre em contato diretamente pelo WhatsApp para receber um orçamento personalizado sem compromisso.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">WhatsApp</p>
                  <p className="font-bold text-lg">(11) 97898-0279</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">E-mail</p>
                  <p className="font-bold text-lg">contato@anevsolar.com.br</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center text-primary">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Atendimento</p>
                  <p className="font-bold text-lg">Segunda a Sábado, das 08h às 18h</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100 shadow-xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Nome Completo</label>
                  <Input placeholder="Seu nome" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Telefone / WhatsApp</label>
                  <Input placeholder="(00) 00000-0000" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">E-mail</label>
                <Input type="email" placeholder="seu@email.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Tipo de Projeto</label>
                <select className="w-full h-12 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <option>Instalação Residencial</option>
                  <option>Instalação Comercial</option>
                  <option>Manutenção Preventiva</option>
                  <option>Reparos Elétricos</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Mensagem (Opcional)</label>
                <Textarea placeholder="Conte-nos um pouco sobre sua necessidade" />
              </div>
              <Button className="w-full" size="lg">Enviar Solicitação</Button>
              <p className="text-xs text-center text-slate-500">
                Ao enviar, você concorda com nossa política de privacidade.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
