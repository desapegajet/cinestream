import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Settings, 
  Heart, 
  MessageCircle, 
  Share2, 
  Calendar,
  MapPin,
  Link as LinkIcon,
  Edit,
  Star,
  Film,
  Tv,
  Award,
  Users,
  Eye
} from 'lucide-react';
import Button from '../components/ui/Button';
import GlassCard from '../components/ui/GlassCard';
import { useAuth } from '../contexts/AuthContext';

interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  coverImage: string;
  bio: string;
  location?: string;
  website?: string;
  joinedDate: string;
  followers: number;
  following: number;
  posts: number;
  badges: string[];
  favoriteGenres: string[];
  stats: {
    moviesWatched: number;
    seriesWatched: number;
    averageRating: number;
    totalHours: number;
  };
}

interface UserPost {
  id: number;
  content: string;
  movie?: {
    title: string;
    poster: string;
    rating: number;
  };
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
}

const mockProfile: UserProfile = {
  id: '1',
  name: 'Ana Silva',
  username: 'ana_cinefila',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b193?w=400&h=400&fit=crop',
  coverImage: 'https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=1200&h=400&fit=crop',
  bio: 'Apaixonada por cinema e séries 🎬 | Crítica independente | Amante de ficção científica e dramas | Sempre em busca da próxima obra-prima ✨',
  location: 'São Paulo, Brasil',
  website: 'ana-reviews.com',
  joinedDate: 'Janeiro 2023',
  followers: 2456,
  following: 1289,
  posts: 157,
  badges: ['Crítica Confiável', 'Maratonista', 'Descobridora'],
  favoriteGenres: ['Drama', 'Ficção Científica', 'Thriller', 'Comédia'],
  stats: {
    moviesWatched: 342,
    seriesWatched: 89,
    averageRating: 7.8,
    totalHours: 1247
  }
};

const mockPosts: UserPost[] = [
  {
    id: 1,
    content: 'Acabei de assistir esse filme incrível! A cinematografia é de outro mundo, e a história me deixou sem palavras. Altamente recomendado! 🎬✨',
    movie: {
      title: 'Avatar: O Caminho da Água',
      poster: 'https://images.unsplash.com/photo-1489599314-a8b8c71f2e9d?w=300&h=450&fit=crop',
      rating: 9.2
    },
    likes: 127,
    comments: 23,
    shares: 15,
    timestamp: '2 horas atrás'
  },
  {
    id: 2,
    content: 'Marathonando essa série hoje e não consigo parar! Alguém mais viciado? 📺',
    movie: {
      title: 'The Last of Us',
      poster: 'https://images.unsplash.com/photo-1585951237318-9ea5e175b891?w=300&h=450&fit=crop',
      rating: 9.5
    },
    likes: 89,
    comments: 34,
    shares: 12,
    timestamp: '1 dia atrás'
  },
  {
    id: 3,
    content: 'Noite de filme clássico! Às vezes os antigos são realmente os melhores. 🍿❤️',
    likes: 156,
    comments: 18,
    shares: 8,
    timestamp: '3 dias atrás'
  }
];

export default function Profile() {
  const { id } = useParams();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [posts, setPosts] = useState<UserPost[]>([]);
  const [activeTab, setActiveTab] = useState<'posts' | 'favorites' | 'stats'>('posts');
  const [isFollowing, setIsFollowing] = useState(false);

  const isOwnProfile = currentUser?.id === id;

  useEffect(() => {
    // Simular carregamento do perfil
    setProfile(mockProfile);
    setPosts(mockPosts);
  }, [id]);

  if (!profile) return null;

  const StatCard = ({ icon: Icon, label, value, color }: any) => (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
    >
      <div className={`w-12 h-12 ${color} rounded-full flex items-center justify-center mx-auto mb-2`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="text-2xl font-bold text-white mb-1">{value}</div>
      <div className="text-gray-400 text-sm">{label}</div>
    </motion.div>
  );

  return (
    <div className="min-h-screen">
      {/* Cover & Profile Section */}
      <motion.div 
        className="relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {/* Cover Image */}
        <div className="h-64 md:h-80 relative overflow-hidden">
          <img 
            src={profile.coverImage} 
            alt="Cover"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* Profile Info */}
        <div className="relative max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-6 -mt-20 md:-mt-16">
            {/* Avatar */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <img 
                src={profile.avatar} 
                alt={profile.name}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white/20 shadow-2xl"
              />
              {isOwnProfile && (
                <button className="absolute bottom-2 right-2 w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Edit className="w-4 h-4 text-white" />
                </button>
              )}
            </motion.div>

            {/* Profile Details */}
            <motion.div 
              className="flex-1 text-center md:text-left"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                {profile.name}
              </h1>
              <p className="text-gray-300 text-lg mb-4">@{profile.username}</p>
              
              {/* Stats */}
              <div className="flex justify-center md:justify-start space-x-6 mb-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{profile.posts}</div>
                  <div className="text-gray-400 text-sm">Posts</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{profile.followers.toLocaleString()}</div>
                  <div className="text-gray-400 text-sm">Seguidores</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{profile.following.toLocaleString()}</div>
                  <div className="text-gray-400 text-sm">Seguindo</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                {isOwnProfile ? (
                  <>
                    <Button variant="ghost">
                      <Edit className="w-4 h-4 mr-2" />
                      Editar Perfil
                    </Button>
                    <Button variant="ghost">
                      <Settings className="w-4 h-4 mr-2" />
                      Configurações
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      onClick={() => setIsFollowing(!isFollowing)}
                      variant={isFollowing ? 'ghost' : 'primary'}
                    >
                      {isFollowing ? 'Seguindo' : 'Seguir'}
                    </Button>
                    <Button variant="ghost">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Mensagem
                    </Button>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Sidebar */}
          <div className="space-y-6">
            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <GlassCard>
                <h3 className="text-lg font-semibold text-white mb-3">Sobre</h3>
                <p className="text-gray-300 leading-relaxed mb-4">{profile.bio}</p>
                
                <div className="space-y-2 text-sm">
                  {profile.location && (
                    <div className="flex items-center space-x-2 text-gray-400">
                      <MapPin className="w-4 h-4" />
                      <span>{profile.location}</span>
                    </div>
                  )}
                  {profile.website && (
                    <div className="flex items-center space-x-2 text-gray-400">
                      <LinkIcon className="w-4 h-4" />
                      <a href={`https://${profile.website}`} className="text-primary-400 hover:underline">
                        {profile.website}
                      </a>
                    </div>
                  )}
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span>Entrou em {profile.joinedDate}</span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <GlassCard>
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                  <Award className="w-5 h-5 mr-2" />
                  Conquistas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profile.badges.map(badge => (
                    <span 
                      key={badge}
                      className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-sm border border-primary-500/30"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            {/* Favorite Genres */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <GlassCard>
                <h3 className="text-lg font-semibold text-white mb-3">Gêneros Favoritos</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.favoriteGenres.map(genre => (
                    <span 
                      key={genre}
                      className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-sm"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <motion.div 
              className="flex space-x-1 glass-card p-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {[
                { key: 'posts', label: 'Posts', icon: MessageCircle },
                { key: 'favorites', label: 'Favoritos', icon: Heart },
                { key: 'stats', label: 'Estatísticas', icon: Star }
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`flex items-center space-x-2 flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === tab.key
                      ? 'bg-primary-500 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </motion.div>

            {/* Tab Content */}
            {activeTab === 'posts' && (
              <div className="space-y-6">
                {posts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <GlassCard className="p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <img 
                          src={profile.avatar} 
                          alt={profile.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <h4 className="font-semibold text-white">{profile.name}</h4>
                          <p className="text-gray-400 text-sm">{post.timestamp}</p>
                        </div>
                      </div>

                      <p className="text-gray-300 leading-relaxed mb-4">{post.content}</p>

                      {post.movie && (
                        <div className="mb-4 p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="flex space-x-4">
                            <img 
                              src={post.movie.poster} 
                              alt={post.movie.title}
                              className="w-16 h-20 object-cover rounded-lg"
                            />
                            <div>
                              <h5 className="font-semibold text-white mb-2">{post.movie.title}</h5>
                              <div className="flex items-center space-x-1">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                <span className="text-white font-semibold">{post.movie.rating}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center space-x-6 text-gray-400">
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4" />
                          <span className="text-sm">{post.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="w-4 h-4" />
                          <span className="text-sm">{post.comments}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Share2 className="w-4 h-4" />
                          <span className="text-sm">{post.shares}</span>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'stats' && (
              <div className="space-y-6">
                <motion.div
                  className="grid grid-cols-2 md:grid-cols-4 gap-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <StatCard 
                    icon={Film} 
                    label="Filmes Assistidos" 
                    value={profile.stats.moviesWatched} 
                    color="bg-gradient-to-br from-primary-500 to-primary-600"
                  />
                  <StatCard 
                    icon={Tv} 
                    label="Séries Assistidas" 
                    value={profile.stats.seriesWatched} 
                    color="bg-gradient-to-br from-accent-500 to-accent-600"
                  />
                  <StatCard 
                    icon={Star} 
                    label="Nota Média" 
                    value={profile.stats.averageRating} 
                    color="bg-gradient-to-br from-yellow-500 to-yellow-600"
                  />
                  <StatCard 
                    icon={Eye} 
                    label="Horas Assistidas" 
                    value={`${profile.stats.totalHours}h`} 
                    color="bg-gradient-to-br from-purple-500 to-purple-600"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <GlassCard>
                    <h3 className="text-xl font-semibold text-white mb-6">Atividade Mensal</h3>
                    <div className="h-64 flex items-center justify-center text-gray-400">
                      {/* Aqui seria implementado um gráfico real */}
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Star className="w-8 h-8 text-white" />
                        </div>
                        <p>Gráfico de atividades em breve</p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              </div>
            )}

            {activeTab === 'favorites' && (
              <motion.div
                className="text-center py-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">Lista de favoritos em breve</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}