import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  MoreHorizontal, 
  Film, 
  Tv, 
  Star,
  Plus,
  TrendingUp,
  Users,
  Search
} from 'lucide-react';
import Button from '../components/ui/Button';
import GlassCard from '../components/ui/GlassCard';
import Input from '../components/ui/Input';

interface Post {
  id: number;
  user: {
    id: number;
    name: string;
    avatar: string;
    verified?: boolean;
  };
  content: string;
  movie?: {
    id: number;
    title: string;
    poster: string;
    rating: number;
    year: number;
    type: 'movie' | 'tv';
  };
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  liked: boolean;
  images?: string[];
}

const mockPosts: Post[] = [
  {
    id: 1,
    user: {
      id: 1,
      name: 'Ana Silva',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b193?w=100&h=100&fit=crop',
      verified: true
    },
    content: 'Acabei de assistir esse filme e WOW! A cinematografia é de outro mundo. James Cameron realmente se superou nesta sequência. Alguém mais ficou emocionado com aquelas cenas aquáticas? 🌊✨',
    movie: {
      id: 1,
      title: 'Avatar: O Caminho da Água',
      poster: 'https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=300&h=450&fit=crop',
      rating: 8.7,
      year: 2022,
      type: 'movie'
    },
    likes: 127,
    comments: 23,
    shares: 15,
    timestamp: '2 horas atrás',
    liked: false
  },
  {
    id: 2,
    user: {
      id: 2,
      name: 'Carlos Mendes',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    },
    content: 'Marathonando The Last of Us hoje e não consigo parar! A atuação do Pedro Pascal é impressionante. Quem mais está viciado nessa série?',
    movie: {
      id: 2,
      title: 'The Last of Us',
      poster: 'https://images.unsplash.com/photo-1585951237318-9ea5e175b891?w=300&h=450&fit=crop',
      rating: 9.5,
      year: 2023,
      type: 'tv'
    },
    likes: 89,
    comments: 34,
    shares: 12,
    timestamp: '4 horas atrás',
    liked: true
  },
  {
    id: 3,
    user: {
      id: 3,
      name: 'Beatriz Costa',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    },
    content: 'Noite de filme com a família! Escolhemos esse clássico e foi perfeito. Às vezes os filmes antigos são os melhores mesmo. 🍿❤️',
    movie: {
      id: 3,
      title: 'O Poderoso Chefão',
      poster: 'https://images.unsplash.com/photo-1523046862844-5b21b7aac0e2?w=300&h=450&fit=crop',
      rating: 9.2,
      year: 1972,
      type: 'movie'
    },
    likes: 156,
    comments: 18,
    shares: 8,
    timestamp: '6 horas atrás',
    liked: false
  },
  {
    id: 4,
    user: {
      id: 4,
      name: 'Rafael Santos',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    content: 'Alguém tem recomendações de filmes de terror para assistir este fim de semana? Quero algo que me faça pular da cadeira! 👻',
    likes: 42,
    comments: 67,
    shares: 5,
    timestamp: '8 horas atrás',
    liked: false
  }
];

const trendingTopics = [
  { name: 'Avatar 2', posts: 1234 },
  { name: 'The Last of Us', posts: 987 },
  { name: 'Filmes de Terror', posts: 654 },
  { name: 'Netflix Originals', posts: 543 },
  { name: 'Documentários', posts: 432 }
];

const suggestedUsers = [
  { id: 1, name: 'Cinema Crítico', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', followers: '12.5K' },
  { id: 2, name: 'Maria Cinéfila', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b193?w=100&h=100&fit=crop', followers: '8.9K' },
  { id: 3, name: 'Séries & Cia', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', followers: '15.2K' }
];

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'para-voce' | 'seguindo' | 'tendencias'>('para-voce');

  useEffect(() => {
    setPosts(mockPosts);
  }, []);

  const handleLike = (postId: number) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            liked: !post.liked,
            likes: post.liked ? post.likes - 1 : post.likes + 1
          }
        : post
    ));
  };

  const PostCard = ({ post }: { post: Post }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <GlassCard className="p-6">
        {/* Post Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <img 
              src={post.user.avatar} 
              alt={post.user.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-semibold text-white">{post.user.name}</h3>
                {post.user.verified && (
                  <div className="w-4 h-4 bg-primary-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}
              </div>
              <p className="text-gray-400 text-sm">{post.timestamp}</p>
            </div>
          </div>
          <button className="text-gray-400 hover:text-white p-2">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Post Content */}
        <div className="mb-4">
          <p className="text-gray-300 leading-relaxed">{post.content}</p>
        </div>

        {/* Movie/TV Show Card */}
        {post.movie && (
          <motion.div 
            className="mb-4 p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-all cursor-pointer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex space-x-4">
              <img 
                src={post.movie.poster} 
                alt={post.movie.title}
                className="w-20 h-28 object-cover rounded-lg"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  {post.movie.type === 'movie' ? (
                    <Film className="w-4 h-4 text-primary-400" />
                  ) : (
                    <Tv className="w-4 h-4 text-accent-400" />
                  )}
                  <h4 className="font-semibold text-white">{post.movie.title}</h4>
                  <span className="text-gray-400 text-sm">({post.movie.year})</span>
                </div>
                <div className="flex items-center space-x-1 mb-2">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-white font-semibold">{post.movie.rating}</span>
                  <span className="text-gray-400 text-sm">IMDb</span>
                </div>
                <span className="inline-block px-2 py-1 bg-primary-500/20 text-primary-400 rounded-full text-xs">
                  {post.movie.type === 'movie' ? 'Filme' : 'Série'}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Post Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div className="flex items-center space-x-6">
            <motion.button
              onClick={() => handleLike(post.id)}
              className={`flex items-center space-x-2 transition-colors ${
                post.liked ? 'text-primary-400' : 'text-gray-400 hover:text-primary-400'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Heart className={`w-5 h-5 ${post.liked ? 'fill-current' : ''}`} />
              <span className="text-sm font-medium">{post.likes}</span>
            </motion.button>
            
            <button className="flex items-center space-x-2 text-gray-400 hover:text-accent-400 transition-colors">
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-medium">{post.comments}</span>
            </button>
            
            <button className="flex items-center space-x-2 text-gray-400 hover:text-green-400 transition-colors">
              <Share2 className="w-5 h-5" />
              <span className="text-sm font-medium">{post.shares}</span>
            </button>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            {/* New Post Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Button
                onClick={() => setShowNewPostModal(true)}
                size="lg"
                className="w-full"
              >
                <Plus className="w-5 h-5 mr-2" />
                Nova Publicação
              </Button>
            </motion.div>

            {/* Trending Topics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <GlassCard>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Tendências
                </h3>
                <div className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <motion.button
                      key={topic.name}
                      className="w-full text-left p-2 rounded-lg hover:bg-white/5 transition-all"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.05 }}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-white font-medium">{topic.name}</span>
                        <span className="text-gray-400 text-sm">{topic.posts}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            {/* Suggested Users */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <GlassCard>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  Sugestões
                </h3>
                <div className="space-y-4">
                  {suggestedUsers.map((user, index) => (
                    <motion.div
                      key={user.id}
                      className="flex items-center justify-between"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                    >
                      <div className="flex items-center space-x-3">
                        <img 
                          src={user.avatar} 
                          alt={user.name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <h4 className="text-white font-medium text-sm">{user.name}</h4>
                          <p className="text-gray-400 text-xs">{user.followers} seguidores</p>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost">
                        Seguir
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-6">
            {/* Feed Tabs */}
            <motion.div 
              className="flex space-x-1 mb-6 glass-card p-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {[
                { key: 'para-voce', label: 'Para você' },
                { key: 'seguindo', label: 'Seguindo' },
                { key: 'tendencias', label: 'Tendências' }
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === tab.key
                      ? 'bg-primary-500 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </motion.div>

            {/* Posts */}
            <div>
              {posts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <PostCard post={post} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Buscar no feed..."
                  className="pl-10"
                />
              </div>
            </motion.div>

            {/* Activity Feed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <GlassCard>
                <h3 className="text-lg font-semibold text-white mb-4">Atividades Recentes</h3>
                <div className="space-y-3">
                  {[
                    { user: 'Ana Silva', action: 'curtiu seu post', time: '5 min atrás' },
                    { user: 'Carlos Mendes', action: 'comentou no seu post', time: '15 min atrás' },
                    { user: 'Beatriz Costa', action: 'começou a seguir você', time: '1 hora atrás' },
                  ].map((activity, index) => (
                    <motion.div
                      key={index}
                      className="text-sm"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.05 }}
                    >
                      <span className="text-white font-medium">{activity.user}</span>
                      <span className="text-gray-400"> {activity.action}</span>
                      <div className="text-gray-500 text-xs">{activity.time}</div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>

      {/* New Post Modal */}
      <AnimatePresence>
        {showNewPostModal && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowNewPostModal(false)}
          >
            <motion.div
              className="w-full max-w-2xl mx-4"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
            >
              <GlassCard>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white">Nova Publicação</h2>
                  <button
                    onClick={() => setShowNewPostModal(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
                
                <div className="space-y-4">
                  <textarea
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder="Compartilhe sua opinião sobre um filme ou série..."
                    className="w-full h-32 p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                  />
                  
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-4 text-gray-400">
                      <button className="hover:text-white transition-colors">
                        <Film className="w-5 h-5" />
                      </button>
                      <button className="hover:text-white transition-colors">
                        <Tv className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <div className="flex space-x-3">
                      <Button 
                        variant="ghost"
                        onClick={() => setShowNewPostModal(false)}
                      >
                        Cancelar
                      </Button>
                      <Button disabled={!newPostContent.trim()}>
                        Publicar
                      </Button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}