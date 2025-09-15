import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, Star, Clock, TrendingUp, Sparkles } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

interface ContentItem {
  id: number;
  title: string;
  poster: string;
  rating: number;
  year: number;
  genre: string;
  type: 'movie' | 'tv';
}

const mockContent: ContentItem[] = [
  { id: 1, title: 'Avatar: O Caminho da Água', poster: 'https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=300&h=450&fit=crop', rating: 8.7, year: 2022, genre: 'Ficção Científica', type: 'movie' },
  { id: 2, title: 'Top Gun: Maverick', poster: 'https://images.unsplash.com/photo-1523046862844-5b21b7aac0e2?w=300&h=450&fit=crop', rating: 9.1, year: 2022, genre: 'Ação', type: 'movie' },
  { id: 3, title: 'The Last of Us', poster: 'https://images.unsplash.com/photo-1585951237318-9ea5e175b891?w=300&h=450&fit=crop', rating: 9.5, year: 2023, genre: 'Drama', type: 'tv' },
  { id: 4, title: 'Wednesday', poster: 'https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=300&h=450&fit=crop', rating: 8.3, year: 2022, genre: 'Mistério', type: 'tv' },
  { id: 5, title: 'Tudo em Todo Lugar', poster: 'https://images.unsplash.com/photo-1523046862844-5b21b7aac0e2?w=300&h=450&fit=crop', rating: 9.2, year: 2022, genre: 'Aventura', type: 'movie' },
];

export default function Home() {
  const [heroContent, setHeroContent] = useState<ContentItem | null>(null);
  const [recommendations, setRecommendations] = useState<ContentItem[]>([]);
  const [trending, setTrending] = useState<ContentItem[]>([]);
  const [newReleases, setNewReleases] = useState<ContentItem[]>([]);

  useEffect(() => {
    // Simular carregamento de dados
    setHeroContent(mockContent[0]);
    setRecommendations(mockContent.slice(1, 4));
    setTrending(mockContent.slice(0, 3));
    setNewReleases(mockContent.slice(2, 5));
  }, []);

  const ContentCard = ({ item, index }: { item: ContentItem; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group"
    >
      <Link to={`/titulo/${item.id}`}>
        <GlassCard hover className="overflow-hidden">
          <div className="aspect-[3/4] relative overflow-hidden rounded-lg mb-3">
            <img 
              src={item.poster} 
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex items-center justify-between text-white text-sm">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{item.rating}</span>
                </div>
                <Button size="sm" className="px-3 py-1">
                  <Play className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
          <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2 group-hover:text-primary-400 transition-colors">
            {item.title}
          </h3>
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>{item.year}</span>
            <span className="capitalize">{item.genre}</span>
          </div>
        </GlassCard>
      </Link>
    </motion.div>
  );

  if (!heroContent) return null;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section 
        className="relative h-[70vh] flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=1920&h=1080&fit=crop" 
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 flex items-center">
          <motion.div 
            className="max-w-2xl"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <motion.div
              className="flex items-center space-x-2 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <TrendingUp className="w-5 h-5 text-primary-400" />
              <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">
                Em destaque hoje
              </span>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {heroContent.title}
            </motion.h1>

            <motion.div
              className="flex items-center space-x-6 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <div className="flex items-center space-x-1">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="text-white font-semibold">{heroContent.rating}</span>
                <span className="text-gray-400">IMDb</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-5 h-5 text-gray-400" />
                <span className="text-gray-400">{heroContent.year}</span>
              </div>
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm text-white backdrop-blur-sm">
                {heroContent.genre}
              </span>
            </motion.div>

            <motion.p 
              className="text-gray-300 text-lg mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              Uma jornada épica que redefine os limites da imaginação e tecnologia. 
              Experimente uma aventura visual única que marca uma nova era no cinema.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <Link to={`/titulo/${heroContent.id}`}>
                <Button size="lg" className="w-full sm:w-auto">
                  <Play className="w-5 h-5 mr-2" />
                  Assistir Agora
                </Button>
              </Link>
              <Link to="/roleta">
                <Button size="lg" variant="ghost" className="w-full sm:w-auto">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Roleta do Dia
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
        {/* Recomendações para você */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Recomendações para você</h2>
              <p className="text-gray-400">Baseado nos seus gostos e histórico</p>
            </div>
            <Link to="/chat-ia">
              <Button variant="ghost">
                <Sparkles className="w-4 h-4 mr-2" />
                Pedir à IA
              </Button>
            </Link>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {recommendations.map((item, index) => (
              <ContentCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </section>

        {/* Tendências */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center mb-8"
          >
            <TrendingUp className="w-6 h-6 text-primary-400 mr-3" />
            <h2 className="text-3xl font-bold text-white">Em Alta</h2>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {trending.map((item, index) => (
              <ContentCard key={`trending-${item.id}`} item={item} index={index} />
            ))}
          </div>
        </section>

        {/* Lançamentos */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-white mb-2">Novos Lançamentos</h2>
            <p className="text-gray-400">Os títulos mais recentes na plataforma</p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {newReleases.map((item, index) => (
              <ContentCard key={`new-${item.id}`} item={item} index={index} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}