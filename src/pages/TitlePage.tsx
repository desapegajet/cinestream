import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, 
  Clock, 
  Calendar, 
  Play, 
  Heart, 
  Share2, 
  MessageSquare, 
  ThumbsUp,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import Button from '../components/ui/Button';
import GlassCard from '../components/ui/GlassCard';
import Input from '../components/ui/Input';

interface TitleData {
  id: number;
  title: string;
  poster: string;
  backdrop: string;
  rating: number;
  year: number;
  genre: string[];
  runtime: number;
  synopsis: string;
  trailer?: string;
  cast: string[];
  director: string;
  whereToWatch: { platform: string; url: string; price?: string }[];
}

interface Comment {
  id: number;
  user: string;
  avatar: string;
  content: string;
  likes: number;
  timestamp: string;
  replies?: Comment[];
}

const mockTitle: TitleData = {
  id: 1,
  title: 'Avatar: O Caminho da Água',
  poster: 'https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=400&h=600&fit=crop',
  backdrop: 'https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=1920&h=1080&fit=crop',
  rating: 8.7,
  year: 2022,
  genre: ['Ficção Científica', 'Aventura', 'Família'],
  runtime: 192,
  synopsis: 'Ambientado mais de uma década após os eventos do primeiro filme, "Avatar: O Caminho da Água" conta a história da família Sully (Jake, Neytiri e seus filhos), os problemas que os perseguem, as batalhas que lutam para se manter vivos e as tragédias que suportam.',
  trailer: 'https://www.youtube.com/embed/d9MyW72ELq0',
  cast: ['Sam Worthington', 'Zoe Saldaña', 'Sigourney Weaver', 'Stephen Lang', 'Kate Winslet'],
  director: 'James Cameron',
  whereToWatch: [
    { platform: 'Netflix', url: '#', price: 'Incluído' },
    { platform: 'Amazon Prime', url: '#', price: 'R$ 19,90' },
    { platform: 'Disney+', url: '#', price: 'Incluído' },
  ]
};

const mockComments: Comment[] = [
  {
    id: 1,
    user: 'Maria Silva',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b193?w=100&h=100&fit=crop',
    content: 'Que filme incrível! A cinematografia é de outro mundo. James Cameron realmente superou a si mesmo nesta sequência.',
    likes: 24,
    timestamp: '2 horas atrás',
    replies: [
      {
        id: 2,
        user: 'João Santos',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        content: 'Concordo totalmente! Os efeitos visuais são impressionantes.',
        likes: 8,
        timestamp: '1 hora atrás'
      }
    ]
  },
  {
    id: 3,
    user: 'Ana Costa',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    content: 'Esperava mais da história, mas visualmente é espetacular. Vale a pena assistir no cinema.',
    likes: 15,
    timestamp: '5 horas atrás'
  }
];

const mockRecommendations = [
  { id: 2, title: 'Alita: Anjo de Combate', poster: 'https://images.unsplash.com/photo-1523046862844-5b21b7aac0e2?w=300&h=450&fit=crop' },
  { id: 3, title: 'Blade Runner 2049', poster: 'https://images.unsplash.com/photo-1585951237318-9ea5e175b891?w=300&h=450&fit=crop' },
  { id: 4, title: 'Duna', poster: 'https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=300&h=450&fit=crop' },
  { id: 5, title: 'Mad Max: Estrada da Fúria', poster: 'https://images.unsplash.com/photo-1523046862844-5b21b7aac0e2?w=300&h=450&fit=crop' },
];

export default function TitlePage() {
  const { id } = useParams();
  const [title, setTitle] = useState<TitleData | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [activeTab, setActiveTab] = useState<'sinopse' | 'trailer' | 'onde-assistir' | 'discussoes'>('sinopse');
  const [expandedComments, setExpandedComments] = useState<number[]>([]);

  useEffect(() => {
    // Simular carregamento dos dados
    setTitle(mockTitle);
    setComments(mockComments);
  }, [id]);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now(),
      user: 'Você',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      content: newComment,
      likes: 0,
      timestamp: 'Agora'
    };

    setComments(prev => [comment, ...prev]);
    setNewComment('');
  };

  const toggleCommentExpansion = (commentId: number) => {
    setExpandedComments(prev =>
      prev.includes(commentId)
        ? prev.filter(id => id !== commentId)
        : [...prev, commentId]
    );
  };

  if (!title) return null;

  const CommentItem = ({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) => (
    <motion.div
      className={`${isReply ? 'ml-12 mt-4' : 'mb-6'} glass-card p-4`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-start space-x-3">
        <img 
          src={comment.avatar} 
          alt={comment.user}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="font-semibold text-white">{comment.user}</span>
            <span className="text-gray-400 text-sm">{comment.timestamp}</span>
          </div>
          <p className="text-gray-300 mb-3">{comment.content}</p>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-1 text-gray-400 hover:text-primary-400 transition-colors">
              <ThumbsUp className="w-4 h-4" />
              <span className="text-sm">{comment.likes}</span>
            </button>
            {!isReply && (
              <button className="text-gray-400 hover:text-white text-sm transition-colors">
                Responder
              </button>
            )}
          </div>
          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-4">
              <button
                onClick={() => toggleCommentExpansion(comment.id)}
                className="flex items-center space-x-1 text-primary-400 hover:text-primary-300 text-sm transition-colors"
              >
                {expandedComments.includes(comment.id) ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    <span>Ocultar respostas</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    <span>Ver {comment.replies.length} resposta(s)</span>
                  </>
                )}
              </button>
              <AnimatePresence>
                {expandedComments.includes(comment.id) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    {comment.replies.map(reply => (
                      <CommentItem key={reply.id} comment={reply} isReply />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section 
        className="relative h-[70vh] flex items-end overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="absolute inset-0">
          <img 
            src={title.backdrop} 
            alt={title.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 pb-12">
          <div className="flex flex-col lg:flex-row items-end gap-8">
            {/* Poster */}
            <motion.div 
              className="flex-shrink-0"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <img 
                src={title.poster} 
                alt={title.title}
                className="w-64 h-96 object-cover rounded-xl shadow-2xl"
              />
            </motion.div>

            {/* Info */}
            <motion.div 
              className="flex-1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {title.genre.map(g => (
                  <span key={g} className="px-3 py-1 bg-white/20 rounded-full text-sm text-white backdrop-blur-sm">
                    {g}
                  </span>
                ))}
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">{title.title}</h1>

              <div className="flex flex-wrap items-center gap-6 mb-6 text-white">
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-semibold">{title.rating}</span>
                  <span className="text-gray-300">IMDb</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <span>{title.year}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <span>{title.runtime} min</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-6">
                <Button size="lg">
                  <Play className="w-5 h-5 mr-2" />
                  Assistir Trailer
                </Button>
                <Button size="lg" variant="ghost">
                  <Heart className="w-5 h-5 mr-2" />
                  Favoritar
                </Button>
                <Button size="lg" variant="ghost">
                  <Share2 className="w-5 h-5 mr-2" />
                  Compartilhar
                </Button>
              </div>

              <p className="text-gray-300 leading-relaxed max-w-3xl">
                Direção: <span className="text-white font-semibold">{title.director}</span>
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Tabs */}
        <motion.div 
          className="flex flex-wrap gap-2 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {[
            { key: 'sinopse', label: 'Sinopse' },
            { key: 'trailer', label: 'Trailer' },
            { key: 'onde-assistir', label: 'Onde Assistir' },
            { key: 'discussoes', label: 'Discussões' }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-primary-500 text-white'
                  : 'bg-white/10 text-gray-300 hover:text-white hover:bg-white/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'sinopse' && (
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <GlassCard>
                    <h2 className="text-2xl font-bold text-white mb-6">Sinopse</h2>
                    <p className="text-gray-300 leading-relaxed text-lg mb-8">
                      {title.synopsis}
                    </p>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-4">Elenco Principal</h3>
                      <div className="flex flex-wrap gap-2">
                        {title.cast.map(actor => (
                          <span key={actor} className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300">
                            {actor}
                          </span>
                        ))}
                      </div>
                    </div>
                  </GlassCard>
                </div>
                <div>
                  <GlassCard>
                    <h3 className="text-xl font-semibold text-white mb-4">Detalhes</h3>
                    <div className="space-y-4 text-sm">
                      <div>
                        <span className="text-gray-400">Diretor:</span>
                        <p className="text-white font-medium">{title.director}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Gêneros:</span>
                        <p className="text-white font-medium">{title.genre.join(', ')}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Duração:</span>
                        <p className="text-white font-medium">{title.runtime} minutos</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Ano:</span>
                        <p className="text-white font-medium">{title.year}</p>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              </div>
            )}

            {activeTab === 'trailer' && (
              <GlassCard>
                {title.trailer ? (
                  <div className="aspect-video">
                    <iframe
                      src={title.trailer}
                      title={`${title.title} Trailer`}
                      className="w-full h-full rounded-lg"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="aspect-video flex items-center justify-center bg-gray-800 rounded-lg">
                    <div className="text-center">
                      <Play className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                      <p className="text-gray-400">Trailer não disponível</p>
                    </div>
                  </div>
                )}
              </GlassCard>
            )}

            {activeTab === 'onde-assistir' && (
              <GlassCard>
                <h2 className="text-2xl font-bold text-white mb-6">Onde Assistir</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {title.whereToWatch.map((platform, index) => (
                    <motion.a
                      key={platform.platform}
                      href={platform.url}
                      className="flex items-center justify-between p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-all group"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div>
                        <h3 className="font-semibold text-white group-hover:text-primary-400 transition-colors">
                          {platform.platform}
                        </h3>
                        <p className="text-gray-400 text-sm">{platform.price}</p>
                      </div>
                      <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-primary-400 transition-colors" />
                    </motion.a>
                  ))}
                </div>
              </GlassCard>
            )}

            {activeTab === 'discussoes' && (
              <div className="space-y-8">
                {/* Comment Form */}
                <GlassCard>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <MessageSquare className="w-6 h-6 mr-3" />
                    Discussões
                  </h2>
                  <form onSubmit={handleCommentSubmit} className="space-y-4">
                    <Input
                      placeholder="Compartilhe sua opinião sobre este título..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="min-h-[100px]"
                    />
                    <Button type="submit" disabled={!newComment.trim()}>
                      Publicar Comentário
                    </Button>
                  </form>
                </GlassCard>

                {/* Comments */}
                <div>
                  <h3 className="text-xl font-semibold text-white mb-6">
                    {comments.length} Comentário{comments.length !== 1 ? 's' : ''}
                  </h3>
                  <div>
                    {comments.map(comment => (
                      <CommentItem key={comment.id} comment={comment} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Recomendações */}
        <motion.section 
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white mb-8">Você também pode gostar</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {mockRecommendations.map((rec, index) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/titulo/${rec.id}`}>
                  <GlassCard hover className="group overflow-hidden">
                    <div className="aspect-[3/4] relative overflow-hidden rounded-lg">
                      <img 
                        src={rec.poster} 
                        alt={rec.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="text-white font-semibold text-sm mt-3 group-hover:text-primary-400 transition-colors">
                      {rec.title}
                    </h3>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}