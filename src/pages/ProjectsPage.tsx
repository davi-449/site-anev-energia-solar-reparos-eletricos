import Projects from '../components/sections/Projects';
import { Card, CardContent } from '../components/ui/card';

const allProjects = [
  {
    title: 'Residência Alphaville',
    category: 'Energia Solar',
    image: 'https://images.unsplash.com/photo-1548518060-338278224214?auto=format&fit=crop&q=80&w=800',
    description: 'Instalação de 12 painéis fotovoltaicos com redução de 90% na conta de luz.'
  },
  {
    title: 'Indústria Têxtil',
    category: 'Infraestrutura Elétrica',
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=800',
    description: 'Reforma completa do quadro de comando e adequação de carga industrial.'
  },
  {
    title: 'Condomínio Solar',
    category: 'Energia Solar',
    image: 'https://images.unsplash.com/photo-1509391366360-fe5bb6583e0c?auto=format&fit=crop&q=80&w=800',
    description: 'Sistema centralizado para atendimento de áreas comuns de condomínio.'
  },
  {
    title: 'Comércio de Alimentos',
    category: 'Manutenção Elétrica',
    image: 'https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&q=80&w=800',
    description: 'Manutenção preventiva em câmaras frias e sistemas elétricos críticos.'
  },
  {
    title: 'Residência Granja Viana',
    category: 'Energia Solar',
    image: 'https://images.unsplash.com/photo-1592833159155-c62df1b35624?auto=format&fit=crop&q=80&w=800',
    description: 'Instalação de sistema on-grid com monitoramento via aplicativo.'
  },
  {
    title: 'Clínica Médica',
    category: 'Infraestrutura Elétrica',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800',
    description: 'Adequação elétrica para equipamentos de alta precisão.'
  },
];

const ProjectsPage = () => {
  return (
    <div className="pb-20">
      <div className="bg-gray-100 py-20 text-center mb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">Nossos Projetos</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Veja como estamos transformando a forma como nossos clientes consomem energia.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProjects.map((project, index) => (
            <Card key={index} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow">
              <img src={project.image} alt={project.title} className="w-full h-56 object-cover" />
              <CardContent className="p-6">
                <span className="text-secondary text-xs font-bold uppercase tracking-widest">{project.category}</span>
                <h3 className="text-xl font-bold mt-2 mb-3 text-primary">{project.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
