import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/ui/Button';
import GlassCard from '../components/ui/GlassCard';

interface Movie {
  id: number;
  title: string;
  poster: string;
  genre: string;
}

const mockMovies: Movie[] = [
  { id: 1, title: 'Avatar', poster: 'https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=300&h=450&fit=crop', genre: 'Ficção Científica' },
  { id: 2, title: 'Titanic', poster: 'https://images.unsplash.com/photo-1523046862844-5b21b7aac0e2?w=300&h=450&fit=crop', genre: 'Romance' },
  { id: 3, title: 'O Poderoso Chefão', poster: 'https://images.unsplash.com/photo-1585951237318-9ea5e175b891?w=300&h=450&fit=crop', genre: 'Crime' },
  { id: 4, title: 'Pulp Fiction', poster: 'https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=300&h=450&fit=crop', genre: 'Thriller' },
  { id: 5, title: 'Forrest Gump', poster: 'https://images.unsplash.com/photo-1523046862844-5b21b7aac0e2?w=300&h=450&fit=crop', genre: 'Drama' },
  { id: 6, title: 'Matrix', poster: 'https://images.unsplash.com/photo-1585951237318-9ea5e175b891?w=300&h=450&fit=crop', genre: 'Ação' },
  { id: 7, title: 'Cidade de Deus', poster: 'https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=300&h=450&fit=crop', genre: 'Drama' },
  { id: 8, title: 'Interestelar', poster: 'https://images.unsplash.com/photo-1523046862844-5b21b7aac0e2?w=300&h=450&fit=crop', genre: 'Ficção Científica' },
];

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedMovies, setSelectedMovies] = useState<number[]>([]);
  const { updateUser, user } = useAuth();

  const steps = [
    {
      title: 'Bem-vindo ao CineStream!',
      subtitle: 'Vamos personalizar sua experiência cinematográfica',
      component: WelcomeStep
    },
    {
      title: 'Escolha seus filmes favoritos',
      subtitle: 'Selecione pelo menos 3 filmes para treinar nossa IA',
      component: MoviesStep
    },
    {
      title: 'Tudo pronto!',
      subtitle: 'Sua experiência personalizada está configurada',
      component: CompleteStep
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    updateUser({ onboardingCompleted: true });
    onComplete();
  };

  const toggleMovie = (movieId: number) => {
    setSelectedMovies(prev => 
      prev.includes(movieId) 
        ? prev.filter(id => id !== movieId)
        : [...prev, movieId]
    );
  };

  function WelcomeStep() {
    return (
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div 
          className="w-32 h-32 bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl flex items-center justify-center mx-auto mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
        >
          <span className="text-white text-5xl font-bold">C</span>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4">
            Olá, {user?.name}! 👋
          </h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Estamos muito felizes em tê-lo conosco! O CineStream é sua plataforma 
            personalizada para descobrir filmes e séries incríveis. Vamos configurar 
            tudo para você ter a melhor experiência possível.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {[
              { icon: '🎬', title: 'Recomendações IA', desc: 'Sugestões personalizadas' },
              { icon: '🎲', title: 'Roleta do Dia', desc: 'Surpresas diárias' },
              { icon: '👥', title: 'Rede Social', desc: 'Compartilhe opiniões' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="glass-card text-center p-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <div className="text-3xl mb-2">{feature.icon}</div>
                <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    );
  }

  function MoviesStep() {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-8">
          <p className="text-gray-400 mb-4">
            Selecione os filmes que você já assistiu e gostou. Isso nos ajuda a entender seu gosto.
          </p>
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-300">
            <span>Selecionados: {selectedMovies.length}</span>
            <span className="text-gray-500">•</span>
            <span className="text-primary-400">Mínimo: 3</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {mockMovies.map((movie, index) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard 
                hover 
                onClick={() => toggleMovie(movie.id)}
                className={`relative cursor-pointer transition-all duration-300 ${
                  selectedMovies.includes(movie.id) 
                    ? 'ring-2 ring-primary-500 bg-primary-500/20' 
                    : ''
                }`}
              >
                <div className="aspect-[3/4] relative overflow-hidden rounded-lg mb-3">
                  <img 
                    src={movie.poster} 
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                  {selectedMovies.includes(movie.id) && (
                    <motion.div 
                      className="absolute inset-0 bg-primary-500/80 flex items-center justify-center"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      <Check className="w-8 h-8 text-white" />
                    </motion.div>
                  )}
                </div>
                <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2">
                  {movie.title}
                </h3>
                <p className="text-gray-400 text-xs">{movie.genre}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  }

  function CompleteStep() {
    return (
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div 
          className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Check className="w-12 h-12 text-white" />
        </motion.div>
        
        <h2 className="text-3xl font-bold text-white mb-4">Perfeito!</h2>
        <p className="text-gray-400 mb-8 leading-relaxed">
          Sua conta está configurada e pronta para usar. Nossa IA já está analisando 
          suas preferências para fornecer as melhores recomendações personalizadas.
        </p>

        <div className="glass-card p-6 mb-8">
          <h3 className="text-white font-semibold mb-4">Próximos passos:</h3>
          <div className="space-y-3 text-left">
            {[
              'Explore as recomendações personalizadas na sua home',
              'Experimente a Roleta do Dia para descobrir algo novo',
              'Interaja com outros usuários no feed social',
              'Use o Chat IA para pedidos específicos'
            ].map((step, index) => (
              <motion.div
                key={index}
                className="flex items-start space-x-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">{index + 1}</span>
                </div>
                <p className="text-gray-300 text-sm">{step}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div 
        className="w-full max-w-4xl"
        key={currentStep}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.3 }}
      >
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-center mb-4">
            {steps.map((_, index) => (
              <div key={index} className="flex items-center">
                <motion.div 
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index <= currentStep ? 'bg-primary-500' : 'bg-gray-700'
                  }`}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: index === currentStep ? 1.1 : 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {index < currentStep ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <span className="text-white text-sm font-bold">{index + 1}</span>
                  )}
                </motion.div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-1 mx-2 ${
                    index < currentStep ? 'bg-primary-500' : 'bg-gray-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-2">
              {steps[currentStep].title}
            </h1>
            <p className="text-gray-400">
              {steps[currentStep].subtitle}
            </p>
          </div>
        </div>

        <GlassCard className="mb-8">
          <AnimatePresence mode="wait">
            <CurrentStepComponent />
          </AnimatePresence>
        </GlassCard>

        {/* Navigation */}
        <div className="flex justify-center">
          <Button
            onClick={handleNext}
            disabled={currentStep === 1 && selectedMovies.length < 3}
            className="px-8"
          >
            {currentStep === steps.length - 1 ? 'Começar!' : 'Continuar'}
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
}