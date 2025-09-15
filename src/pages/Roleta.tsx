import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles, Star, Clock, Play, RotateCcw } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/ui/Button';
import GlassCard from '../components/ui/GlassCard';

interface RoletaResult {
  id: number;
  title: string;
  poster: string;
  rating: number;
  year: number;
  genre: string;
  synopsis: string;
  trailer?: string;
}

const mockResults: RoletaResult[] = [
  {
    id: 1,
    title: 'Cidade Perdida',
    poster: 'https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=400&h=600&fit=crop',
    rating: 8.5,
    year: 2023,
    genre: 'Aventura',
    synopsis: 'Uma arqueóloga embarca em uma jornada épica para encontrar uma cidade perdida cheia de tesouros e mistérios antigos.',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 2,
    title: 'Labirinto Mental',
    poster: 'https://images.unsplash.com/photo-1523046862844-5b21b7aac0e2?w=400&h=600&fit=crop',
    rating: 9.1,
    year: 2023,
    genre: 'Ficção Científica',
    synopsis: 'Um thriller psicológico que explora os limites da mente humana através da tecnologia de realidade virtual.',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 3,
    title: 'Ecos do Passado',
    poster: 'https://images.unsplash.com/photo-1585951237318-9ea5e175b891?w=400&h=600&fit=crop',
    rating: 8.8,
    year: 2022,
    genre: 'Drama',
    synopsis: 'Uma história comovente sobre família, perdão e a força dos laços que nos unem através do tempo.',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
];

function SpinningWheel({ isSpinning, onSpinComplete }: { isSpinning: boolean; onSpinComplete: () => void }) {
  const meshRef = useRef<any>(null);
  const [rotation, setRotation] = useState(0);

  useFrame((state, delta) => {
    if (meshRef.current && isSpinning) {
      meshRef.current.rotation.z += delta * 10;
      setRotation(meshRef.current.rotation.z);
    }
  });

  // Simular parada da roleta após 3 segundos
  useState(() => {
    if (isSpinning) {
      setTimeout(() => {
        onSpinComplete();
      }, 3000);
    }
  });

  return (
    <mesh ref={meshRef}>
      <cylinderGeometry args={[2, 2, 0.2, 8]} />
      <meshStandardMaterial 
        color="#ef4444" 
        transparent 
        opacity={0.8} 
        roughness={0.3}
        metalness={0.7}
      />
    </mesh>
  );
}

export default function Roleta() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<RoletaResult | null>(null);
  const [hasSpunToday, setHasSpunToday] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const { user } = useAuth();

  const handleSpin = () => {
    if (hasSpunToday || isSpinning) return;

    setIsSpinning(true);
    setResult(null);
    setShowResult(false);

    // Simular resultado após 3 segundos
    setTimeout(() => {
      const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)];
      setResult(randomResult);
      setIsSpinning(false);
      setHasSpunToday(true);
      setShowResult(true);
    }, 3000);
  };

  const resetDemo = () => {
    setHasSpunToday(false);
    setResult(null);
    setShowResult(false);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-primary-400 mr-3" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">Roleta do Dia</h1>
            <Sparkles className="w-8 h-8 text-primary-400 ml-3" />
          </div>
          <p className="text-xl text-gray-400 mb-2">
            Deixe o destino escolher sua próxima aventura cinematográfica
          </p>
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
            <span>Plano: {user?.plan || 'Free'}</span>
            <span>•</span>
            <span>1 giro por dia</span>
            {hasSpunToday && (
              <>
                <span>•</span>
                <span className="text-primary-400">Usado hoje</span>
              </>
            )}
          </div>
        </motion.div>

        {/* Roleta 3D */}
        <motion.div 
          className="relative h-96 mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard className="h-full flex items-center justify-center relative overflow-hidden">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3b82f6" />
              <SpinningWheel 
                isSpinning={isSpinning} 
                onSpinComplete={() => {}}
              />
            </Canvas>

            {/* Overlay content */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div 
                className="text-center"
                animate={{ opacity: isSpinning ? 0.5 : 1 }}
              >
                {!isSpinning && !showResult && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <Sparkles className="w-16 h-16 text-primary-400 mx-auto mb-4 animate-pulse" />
                    <h3 className="text-2xl font-bold text-white mb-2">Pronto para a surpresa?</h3>
                    <p className="text-gray-400">Clique no botão para girar a roleta</p>
                  </motion.div>
                )}

                {isSpinning && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-white"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="w-12 h-12 mx-auto mb-4" />
                    </motion.div>
                    <h3 className="text-xl font-bold">Girando...</h3>
                    <p className="text-gray-400">Escolhendo o filme perfeito para você</p>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Botão de Giro */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Button
            onClick={handleSpin}
            disabled={hasSpunToday || isSpinning}
            size="lg"
            className={`px-12 py-4 text-xl font-bold ${
              isSpinning ? 'animate-pulse' : ''
            }`}
          >
            {isSpinning ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="mr-3"
                >
                  <RotateCcw className="w-6 h-6" />
                </motion.div>
                Girando...
              </>
            ) : hasSpunToday ? (
              'Volte amanhã!'
            ) : (
              <>
                <Sparkles className="w-6 h-6 mr-3" />
                Girar Roleta
              </>
            )}
          </Button>

          {/* Botão para resetar demo */}
          {hasSpunToday && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4"
            >
              <Button
                onClick={resetDemo}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
              >
                Reset (Demo)
              </Button>
            </motion.div>
          )}
        </motion.div>

        {/* Resultado */}
        <AnimatePresence>
          {showResult && result && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <GlassCard className="overflow-hidden">
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Poster */}
                  <div className="lg:w-1/3">
                    <motion.div 
                      className="aspect-[3/4] relative overflow-hidden rounded-lg"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <img 
                        src={result.poster} 
                        alt={result.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center space-x-2 text-white">
                          <Star className="w-5 h-5 text-yellow-400 fill-current" />
                          <span className="font-bold">{result.rating}</span>
                          <span className="text-gray-300">• {result.year}</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Info */}
                  <div className="lg:w-2/3">
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <div className="flex items-center mb-4">
                        <span className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-sm font-medium mr-4">
                          {result.genre}
                        </span>
                        <div className="flex items-center text-gray-400 text-sm">
                          <Clock className="w-4 h-4 mr-1" />
                          {result.year}
                        </div>
                      </div>

                      <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                        {result.title}
                      </h2>

                      <p className="text-gray-300 text-lg leading-relaxed mb-8">
                        {result.synopsis}
                      </p>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <Button size="lg" className="flex-1 sm:flex-none">
                          <Play className="w-5 h-5 mr-2" />
                          Ver Detalhes
                        </Button>
                        
                        {result.trailer && (
                          <Button size="lg" variant="ghost" className="flex-1 sm:flex-none">
                            <Play className="w-5 h-5 mr-2" />
                            Trailer
                          </Button>
                        )}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </GlassCard>

              {/* Congratulations */}
              <motion.div 
                className="text-center mt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center justify-center mb-4">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: 0 }}
                      animate={{ scale: 1, rotate: 360 }}
                      transition={{ delay: 0.7 + i * 0.1, type: "spring" }}
                    >
                      <Sparkles className="w-6 h-6 text-primary-400 mx-2" />
                    </motion.div>
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  🎉 Sua escolha do dia está aqui!
                </h3>
                <p className="text-gray-400">
                  A roleta escolheu este título especialmente para você. Aproveite!
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Info Cards */}
        {!showResult && (
          <motion.div 
            className="grid md:grid-cols-2 gap-6 mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <GlassCard>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Como funciona?</h3>
                <p className="text-gray-400 leading-relaxed">
                  Nossa IA analisa suas preferências e o catálogo completo para escolher 
                  algo que você realmente vai gostar, mas nunca considerou assistir.
                </p>
              </div>
            </GlassCard>

            <GlassCard>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-500 to-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Uma vez por dia</h3>
                <p className="text-gray-400 leading-relaxed">
                  Todos os usuários podem usar a roleta uma vez por dia, independente do plano. 
                  Isso torna cada giro especial e valoriza sua experiência.
                </p>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </div>
    </div>
  );
}