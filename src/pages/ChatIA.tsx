import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, Film, Tv, Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import GlassCard from '../components/ui/GlassCard';

interface Message {
  id: number;
  content: string;
  isUser: boolean;
  timestamp: Date;
  recommendations?: MovieRecommendation[];
}

interface MovieRecommendation {
  id: number;
  title: string;
  poster: string;
  rating: number;
  year: number;
  genre: string;
  reason: string;
}

const mockRecommendations: MovieRecommendation[] = [
  {
    id: 1,
    title: 'Interestelar',
    poster: 'https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=300&h=450&fit=crop',
    rating: 8.6,
    year: 2014,
    genre: 'Ficção Científica',
    reason: 'Baseado no seu interesse em filmes de ficção científica complexos e emocionantes.'
  },
  {
    id: 2,
    title: 'O Filme da Minha Vida',
    poster: 'https://images.unsplash.com/photo-1523046862844-5b21b7aac0e2?w=300&h=450&fit=crop',
    rating: 8.2,
    year: 2017,
    genre: 'Drama',
    reason: 'Uma história tocante que combina drama familiar com elementos nostálgicos.'
  },
  {
    id: 3,
    title: 'Mad Max: Estrada da Fúria',
    poster: 'https://images.unsplash.com/photo-1585951237318-9ea5e175b891?w=300&h=450&fit=crop',
    rating: 8.1,
    year: 2015,
    genre: 'Ação',
    reason: 'Ação intensa com cinematografia impressionante e personagens cativantes.'
  },
];

const suggestedQuestions = [
  "Quero um filme de terror para hoje à noite",
  "Sugira séries parecidas com Stranger Things",
  "Filmes de comédia romântica dos anos 90",
  "Documentários sobre natureza",
  "Anime com boa dublagem em português"
];

export default function ChatIA() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [usageCount, setUsageCount] = useState(3); // Demo: 3 mensagens usadas
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  const maxMessages = {
    free: 10,
    premium: 50,
    vip: 'unlimited' as const
  };

  const currentLimit = maxMessages[user?.plan || 'free'];
  const remainingMessages = typeof currentLimit === 'number' ? currentLimit - usageCount : 'unlimited';

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Welcome message
    const welcomeMessage: Message = {
      id: 1,
      content: `Olá! 👋 Sou a IA do CineStream, sua assistente pessoal para recomendações de filmes e séries. \n\nPosso ajudar você a:\n• Encontrar filmes baseados no seu humor\n• Descobrir séries similares às que você gosta\n• Recomendar títulos por gênero, ano ou diretor\n• Sugerir algo perfeito para assistir com amigos ou família\n\nO que você gostaria de assistir hoje?`,
      isUser: false,
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (content: string = inputValue) => {
    if (!content.trim() || isTyping) return;
    if (typeof remainingMessages === 'number' && remainingMessages <= 0) return;

    const userMessage: Message = {
      id: Date.now(),
      content,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    setUsageCount(prev => prev + 1);

    // Simular resposta da IA
    setTimeout(() => {
      const aiResponse: Message = {
        id: Date.now() + 1,
        content: `Baseado na sua solicitação "${content}", encontrei algumas recomendações perfeitas para você! Analisei seu histórico e preferências para trazer opções que realmente combinam com seu gosto.`,
        isUser: false,
        timestamp: new Date(),
        recommendations: mockRecommendations
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const MessageBubble = ({ message }: { message: Message }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${message.isUser ? 'justify-end' : 'justify-start'} mb-6`}
    >
      <div className={`flex items-start space-x-3 max-w-[80%] ${message.isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
        {/* Avatar */}
        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
          message.isUser 
            ? 'bg-gradient-to-br from-primary-500 to-accent-500' 
            : 'bg-gradient-to-br from-purple-500 to-pink-500'
        }`}>
          {message.isUser ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
        </div>

        {/* Message Content */}
        <div className={`glass-card p-4 ${message.isUser ? 'bg-primary-500/20' : 'bg-purple-500/20'}`}>
          <p className="text-white whitespace-pre-line leading-relaxed">
            {message.content}
          </p>
          
          {/* Movie Recommendations */}
          {message.recommendations && (
            <div className="mt-4 space-y-3">
              <h4 className="text-white font-semibold flex items-center">
                <Sparkles className="w-4 h-4 mr-2" />
                Recomendações para você:
              </h4>
              {message.recommendations.map((movie, index) => (
                <motion.div
                  key={movie.id}
                  className="glass-card p-3 hover:bg-white/10 transition-all cursor-pointer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex space-x-3">
                    <img 
                      src={movie.poster} 
                      alt={movie.title}
                      className="w-16 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h5 className="font-semibold text-white">{movie.title}</h5>
                        <span className="text-xs text-gray-400">({movie.year})</span>
                      </div>
                      <div className="flex items-center space-x-4 mb-2">
                        <div className="flex items-center space-x-1">
                          <Star className="w-3 h-3 text-yellow-400 fill-current" />
                          <span className="text-sm text-white">{movie.rating}</span>
                        </div>
                        <span className="text-xs text-gray-400">{movie.genre}</span>
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        {movie.reason}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="text-xs text-gray-400 mt-2">
            {message.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <motion.div 
        className="glass-nav px-4 py-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Chat IA</h1>
              <p className="text-sm text-gray-400">Sua assistente pessoal para recomendações</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-sm text-gray-300">
              Plano: <span className="text-primary-400 font-semibold capitalize">{user?.plan || 'Free'}</span>
            </div>
            <div className="text-xs text-gray-400">
              {typeof remainingMessages === 'number' 
                ? `${remainingMessages} mensagens restantes` 
                : 'Mensagens ilimitadas'
              }
            </div>
          </div>
        </div>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-hidden">
        <div className="max-w-4xl mx-auto h-full flex flex-col">
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-1">
              {messages.map(message => (
                <MessageBubble key={message.id} message={message} />
              ))}
              
              {/* Typing Indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex justify-start mb-6"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                      <div className="glass-card p-4 bg-purple-500/20">
                        <div className="flex space-x-2">
                          {[...Array(3)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="w-2 h-2 bg-white rounded-full"
                              animate={{ opacity: [0.3, 1, 0.3] }}
                              transition={{ 
                                duration: 1.5, 
                                repeat: Infinity, 
                                delay: i * 0.2 
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Suggested Questions */}
          {messages.length === 1 && (
            <motion.div 
              className="px-4 pb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="mb-4">
                <h3 className="text-white font-semibold mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Sugestões para começar:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((question, index) => (
                    <motion.button
                      key={question}
                      onClick={() => handleSendMessage(question)}
                      className="px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm text-gray-300 hover:text-white transition-all"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {question}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Input */}
          <motion.div 
            className="p-4 glass-nav"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
              className="flex space-x-3"
            >
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={
                  typeof remainingMessages === 'number' && remainingMessages <= 0
                    ? 'Limite de mensagens atingido. Faça upgrade do seu plano!'
                    : 'Digite sua pergunta ou pedido de recomendação...'
                }
                disabled={isTyping || (typeof remainingMessages === 'number' && remainingMessages <= 0)}
                className="flex-1"
              />
              <Button
                type="submit"
                disabled={!inputValue.trim() || isTyping || (typeof remainingMessages === 'number' && remainingMessages <= 0)}
                className="px-6"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
            
            {typeof remainingMessages === 'number' && remainingMessages <= 5 && (
              <motion.div 
                className="mt-3 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-sm text-orange-400">
                  {remainingMessages > 0 
                    ? `Atenção: Você tem apenas ${remainingMessages} mensagem${remainingMessages !== 1 ? 's' : ''} restante${remainingMessages !== 1 ? 's' : ''} este mês.`
                    : 'Limite de mensagens atingido! Faça upgrade do seu plano para continuar.'
                  }
                </p>
                {remainingMessages <= 2 && (
                  <Button size="sm" className="mt-2">
                    Fazer Upgrade
                  </Button>
                )}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}