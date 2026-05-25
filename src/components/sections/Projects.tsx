import { Button } from "../ui/button";

const projects = [
  {
    title: 'Residência Alphaville',
    category: 'Energia Solar',
    image: 'https://images.unsplash.com/photo-1548518060-338278224214?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Indústria Têxtil',
    category: 'Infraestrutura Elétrica',
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Condomínio Solar',
    category: 'Energia Solar',
    image: 'https://images.unsplash.com/photo-1509391366360-fe5bb6583e0c?auto=format&fit=crop&q=80&w=800',
  },
];

const Projects = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Projetos Realizados</h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Confira alguns de nossos trabalhos mais recentes e a qualidade de nossa entrega.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden rounded-xl h-64 shadow-lg">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 text-left">
                <span className="text-secondary text-sm font-bold uppercase tracking-wider">{project.category}</span>
                <h4 className="text-white text-xl font-bold">{project.title}</h4>
              </div>
            </div>
          ))}
        </div>
        
        <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white" asChild>
          <a href="/projetos">Ver Todos os Projetos</a>
        </Button>
      </div>
    </section>
  );
};

export default Projects;
