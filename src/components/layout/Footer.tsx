import { Phone, Mail, MapPin, Sun, Instagram, Facebook } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sun className="text-accent h-6 w-6" />
              <span className="text-xl font-bold uppercase tracking-wider">ANEV <span className="text-accent">Solar</span></span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Especialistas em energia solar e soluções elétricas de alta performance. Compromisso com a sustentabilidade e economia para sua residência ou empresa.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-primary transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Início</a></li>
              <li><a href="#servicos" className="text-slate-400 hover:text-white transition-colors">Serviços</a></li>
              <li><a href="#como-funciona" className="text-slate-400 hover:text-white transition-colors">Como Funciona</a></li>
              <li><a href="#sobre" className="text-slate-400 hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href="#contato" className="text-slate-400 hover:text-white transition-colors">Contato</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Nossos Serviços</h4>
            <ul className="space-y-3">
              <li className="text-slate-400">Instalação Solar</li>
              <li className="text-slate-400">Manutenção Preventiva</li>
              <li className="text-slate-400">Reparos Elétricos</li>
              <li className="text-slate-400">Projetos de Engenharia</li>
              <li className="text-slate-400">Consultoria Energética</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="text-accent shrink-0" size={20} />
                <span className="text-slate-400">(11) 97898-0279</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-accent shrink-0" size={20} />
                <span className="text-slate-400">contato@anevsolar.com.br</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-accent shrink-0" size={20} />
                <span className="text-slate-400">São Paulo, SP - Atendimento em toda região metropolitana</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} ANEV Energia Solar & Reparos Elétricos. Todos os direitos reservados.
          </p>
          <p className="text-slate-500 text-sm">
            Desenvolvido por <a href="#" className="hover:text-white underline">Agência B2B</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
