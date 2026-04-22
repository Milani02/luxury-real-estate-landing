import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, TrendingUp, Sparkles, Key, ArrowRight, MessageCircle } from 'lucide-react';

// --- Mock Data ---
const properties = [
  {
    id: 1,
    name: "Lumina Signature",
    location: "Gleba Palhano, Londrina",
    price: "A partir de R$ 1.2M",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Lançamento", "4 Suítes"]
  },
  {
    id: 2,
    name: "Onyx Tower",
    location: "Centro, Ibiporã",
    price: "A partir de R$ 850k",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Pré-venda", "Rooftop"]
  }
];

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function LuxuryRealEstateLanding() {
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 1000], [0, 300]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-amber-500/30 overflow-hidden">
      
      {/* --- Navbar Glassmorphism --- */}
      <nav className="fixed top-0 w-full z-50 bg-zinc-950/50 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <span className="text-xl font-light text-white tracking-widest uppercase">
            Milani <span className="text-amber-500 font-bold">Elite</span>
          </span>
          <button className="hidden md:block px-6 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm transition-all duration-300">
            Falar com Especialista
          </button>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative h-[90vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: parallaxY }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-zinc-950/60 to-zinc-950 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Fachada luxuosa" 
            className="w-full h-full object-cover scale-105"
          />
        </motion.div>

        <div className="relative z-20 max-w-4xl mx-auto px-6 text-center mt-20">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <span className="inline-block py-1 px-3 mb-6 border border-amber-500/30 bg-amber-500/10 text-amber-500 rounded-full text-sm tracking-wider uppercase">
              Oportunidades Exclusivas
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
              O Seu Novo Padrão de <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-600">
                Vida na Planta.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto font-light">
              Acesso antecipado aos empreendimentos mais cobiçados da região. Personalização, valorização e condições exclusivas de investidor.
            </p>
            <button className="group relative px-8 py-4 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold rounded-full text-lg transition-all duration-300 shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:shadow-[0_0_50px_rgba(245,158,11,0.5)] hover:scale-105">
              Receber Apresentações
              <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* --- Benefícios Section --- */}
      <section className="py-24 bg-zinc-950 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">A Vantagem do Zero</h2>
            <p className="text-zinc-400">Por que investir na planta é a decisão inteligente.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: TrendingUp, title: "Alta Valorização", desc: "Ganho de capital expressivo entre a compra na planta e a entrega das chaves." },
              { icon: Sparkles, title: "Personalização", desc: "Adapte a planta, acabamentos e automação para refletir o seu estilo de vida." },
              { icon: Key, title: "Condições Flexíveis", desc: "Fluxo de pagamento diluído durante o período de obras direto com a construtora." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
                transition={{ delay: idx * 0.2 }}
                className="bg-zinc-900/40 backdrop-blur-sm border border-zinc-800 p-8 rounded-2xl hover:bg-zinc-800/50 transition-colors group"
              >
                <div className="w-14 h-14 bg-amber-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="w-7 h-7 text-amber-500" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Lançamentos (Sneak Peeks) --- */}
      <section className="py-24 bg-zinc-900/20 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Coleção Exclusiva</h2>
              <p className="text-zinc-400">Sneak peek dos próximos marcos arquitetônicos.</p>
            </div>
            <button className="hidden md:flex items-center text-amber-500 hover:text-amber-400 font-medium">
              Ver todos <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {properties.map((prop, idx) => (
              <motion.div 
                key={prop.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
                transition={{ delay: idx * 0.2 }}
                className="group cursor-pointer rounded-2xl overflow-hidden relative"
              >
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  {prop.tags.map(tag => (
                    <span key={tag} className="bg-zinc-950/80 backdrop-blur-md text-xs font-semibold text-white px-3 py-1.5 rounded-full border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="aspect-[4/3] overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent z-10 opacity-80" />
                  <img 
                    src={prop.image} 
                    alt={prop.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                  <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                    <h3 className="text-3xl font-bold text-white mb-2">{prop.name}</h3>
                    <div className="flex items-center text-zinc-300 mb-4">
                      <MapPin className="w-4 h-4 mr-2 text-amber-500" />
                      {prop.location}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-light text-amber-400">{prop.price}</span>
                      <button className="bg-white/10 hover:bg-amber-500 hover:text-zinc-950 text-white px-5 py-2 rounded-full text-sm font-medium transition-all backdrop-blur-sm border border-white/10">
                        Detalhes
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Sobre o Corretor & Contato --- */}
      <section className="py-24 bg-zinc-950 relative z-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-amber-500/50 p-1 mb-8">
              <div className="w-full h-full rounded-full bg-zinc-800 animate-pulse" /> {/* Placeholder da foto */}
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Atendimento Premium, <br/>Resultados Sólidos.</h2>
            <p className="text-zinc-400 mb-6 text-lg leading-relaxed">
              Com anos de expertise no mercado de alto padrão, minha missão é mapear seu perfil e conectá-lo exclusivamente aos projetos que fazem sentido para o seu patrimônio e estilo de vida.
            </p>
            <div className="flex items-center gap-4 text-amber-500 font-medium">
              <span className="text-4xl font-light">10+</span>
              <span className="text-sm text-zinc-400">Anos de<br/>Experiência</span>
            </div>
          </motion.div>

          {/* Form Glassmorphism */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            
            <h3 className="text-2xl font-bold text-white mb-2">Acesso Restrito</h3>
            <p className="text-zinc-400 mb-8 text-sm">Cadastre-se para receber o book completo dos lançamentos antes da abertura ao público.</p>
            
            <form className="space-y-4">
              <input type="text" placeholder="Nome Completo" className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-amber-500/50 transition-colors" />
              <input type="email" placeholder="E-mail" className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-amber-500/50 transition-colors" />
              <input type="tel" placeholder="WhatsApp" className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-amber-500/50 transition-colors" />
              <button className="w-full bg-white text-zinc-950 hover:bg-amber-500 font-bold rounded-xl px-5 py-4 mt-4 transition-colors">
                Solicitar Material
              </button>
            </form>
          </motion.div>

        </div>
      </section>

      {/* --- WhatsApp Floating Button --- */}
      <a 
        href="#" 
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform flex items-center justify-center group"
      >
        <span className="absolute w-full h-full bg-[#25D366] rounded-full animate-ping opacity-40"></span>
        <MessageCircle className="w-7 h-7 relative z-10" />
      </a>

    </div>
  );
}