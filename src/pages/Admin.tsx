import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Users, 
  MessageSquare, 
  BarChart3, 
  Settings, 
  Shield, 
  CreditCard,
  Flag,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Trash2,
  Ban
} from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

const sidebarItems = [
  { path: '/admin', icon: BarChart3, label: 'Dashboard', exact: true },
  { path: '/admin/usuarios', icon: Users, label: 'Usuários' },
  { path: '/admin/moderacao', icon: Shield, label: 'Moderação' },
  { path: '/admin/planos', icon: CreditCard, label: 'Planos & Pagamentos' },
  { path: '/admin/configuracoes', icon: Settings, label: 'Configurações' },
];

const mockStats = {
  totalUsers: 15847,
  activeUsers: 12394,
  totalPosts: 3421,
  reportsToday: 23,
  revenue: 45230.50,
  subscriptions: {
    free: 8920,
    premium: 5847,
    vip: 1080
  }
};

const mockReports = [
  { id: 1, type: 'post', content: 'Comentário ofensivo sobre...', reporter: 'user123', status: 'pending', timestamp: '2 horas atrás' },
  { id: 2, type: 'user', content: 'Perfil com conteúdo inapropriado', reporter: 'user456', status: 'resolved', timestamp: '5 horas atrás' },
  { id: 3, type: 'post', content: 'Spam repetitivo', reporter: 'user789', status: 'pending', timestamp: '1 dia atrás' },
];

const mockUsers = [
  { id: 1, name: 'Ana Silva', email: 'ana@email.com', plan: 'premium', status: 'active', joined: '2023-01-15' },
  { id: 2, name: 'Carlos Mendes', email: 'carlos@email.com', plan: 'free', status: 'active', joined: '2023-02-20' },
  { id: 3, name: 'Maria Santos', email: 'maria@email.com', plan: 'vip', status: 'suspended', joined: '2023-01-05' },
];

function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total de Usuários</p>
                <p className="text-3xl font-bold text-white">{mockStats.totalUsers.toLocaleString()}</p>
                <p className="text-green-400 text-sm">+12% este mês</p>
              </div>
              <Users className="w-12 h-12 text-primary-400" />
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Usuários Ativos</p>
                <p className="text-3xl font-bold text-white">{mockStats.activeUsers.toLocaleString()}</p>
                <p className="text-green-400 text-sm">+8% este mês</p>
              </div>
              <TrendingUp className="w-12 h-12 text-accent-400" />
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Posts Hoje</p>
                <p className="text-3xl font-bold text-white">{mockStats.totalPosts.toLocaleString()}</p>
                <p className="text-yellow-400 text-sm">+5% ontem</p>
              </div>
              <MessageSquare className="w-12 h-12 text-yellow-400" />
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Receita Mensal</p>
                <p className="text-3xl font-bold text-white">R$ {mockStats.revenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                <p className="text-green-400 text-sm">+18% este mês</p>
              </div>
              <CreditCard className="w-12 h-12 text-green-400" />
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <GlassCard>
            <h3 className="text-xl font-semibold text-white mb-6">Distribuição de Planos</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Free</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 h-2 bg-gray-700 rounded-full">
                    <div className="w-16 h-2 bg-gray-400 rounded-full"></div>
                  </div>
                  <span className="text-white font-semibold">{mockStats.subscriptions.free.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Premium</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 h-2 bg-gray-700 rounded-full">
                    <div className="w-20 h-2 bg-primary-500 rounded-full"></div>
                  </div>
                  <span className="text-white font-semibold">{mockStats.subscriptions.premium.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">VIP</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 h-2 bg-gray-700 rounded-full">
                    <div className="w-8 h-2 bg-yellow-500 rounded-full"></div>
                  </div>
                  <span className="text-white font-semibold">{mockStats.subscriptions.vip.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <GlassCard>
            <h3 className="text-xl font-semibold text-white mb-6">Atividade Recente</h3>
            <div className="space-y-4">
              {[
                { action: 'Novo usuário registrado', time: '2 min atrás', type: 'success' },
                { action: 'Post denunciado', time: '15 min atrás', type: 'warning' },
                { action: 'Assinatura Premium ativada', time: '32 min atrás', type: 'success' },
                { action: 'Usuário bloqueado', time: '1h atrás', type: 'error' },
              ].map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'success' ? 'bg-green-400' :
                    activity.type === 'warning' ? 'bg-yellow-400' : 'bg-red-400'
                  }`} />
                  <div className="flex-1">
                    <p className="text-white text-sm">{activity.action}</p>
                    <p className="text-gray-400 text-xs">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}

function UserManagement() {
  const [users, setUsers] = useState(mockUsers);
  
  const handleUserAction = (userId: number, action: 'suspend' | 'activate' | 'delete') => {
    setUsers(prev => prev.map(user => {
      if (user.id === userId) {
        if (action === 'suspend') return { ...user, status: 'suspended' };
        if (action === 'activate') return { ...user, status: 'active' };
        return user;
      }
      return user;
    }).filter(user => action === 'delete' ? user.id !== userId : true));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Gerenciar Usuários</h2>
        <div className="text-gray-400">Total: {users.length} usuários</div>
      </div>

      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Nome</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Email</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Plano</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Status</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="border-b border-white/5">
                  <td className="py-4 px-4 text-white font-medium">{user.name}</td>
                  <td className="py-4 px-4 text-gray-300">{user.email}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.plan === 'free' ? 'bg-gray-500/20 text-gray-400' :
                      user.plan === 'premium' ? 'bg-primary-500/20 text-primary-400' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {user.plan.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === 'active' ? 'bg-green-500/20 text-green-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {user.status === 'active' ? 'Ativo' : 'Suspenso'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => handleUserAction(user.id, user.status === 'active' ? 'suspend' : 'activate')}
                      >
                        {user.status === 'active' ? <Ban className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => handleUserAction(user.id, 'delete')}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}

function Moderation() {
  const [reports, setReports] = useState(mockReports);

  const handleReport = (reportId: number, action: 'approve' | 'reject') => {
    setReports(prev => prev.map(report => 
      report.id === reportId 
        ? { ...report, status: action === 'approve' ? 'resolved' : 'rejected' }
        : report
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Moderação</h2>
        <div className="flex items-center space-x-2 text-orange-400">
          <AlertTriangle className="w-5 h-5" />
          <span>{reports.filter(r => r.status === 'pending').length} pendentes</span>
        </div>
      </div>

      <div className="space-y-4">
        {reports.map(report => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <GlassCard>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <Flag className="w-5 h-5 text-orange-400" />
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      report.status === 'pending' ? 'bg-orange-500/20 text-orange-400' :
                      report.status === 'resolved' ? 'bg-green-500/20 text-green-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {report.status === 'pending' ? 'Pendente' : 
                       report.status === 'resolved' ? 'Resolvido' : 'Rejeitado'}
                    </span>
                    <span className="text-gray-400 text-sm">{report.timestamp}</span>
                  </div>
                  <p className="text-white font-medium mb-2">{report.content}</p>
                  <p className="text-gray-400 text-sm">
                    Reportado por: <span className="text-gray-300">{report.reporter}</span>
                  </p>
                </div>
                
                {report.status === 'pending' && (
                  <div className="flex space-x-2 ml-4">
                    <Button 
                      size="sm" 
                      onClick={() => handleReport(report.id, 'approve')}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Aprovar
                    </Button>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => handleReport(report.id, 'reject')}
                    >
                      <XCircle className="w-4 h-4 mr-1" />
                      Rejeitar
                    </Button>
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function PlanManagement() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Planos & Pagamentos</h2>
      
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-xl font-semibold text-white mb-4">Configuração de Planos</h3>
          <div className="space-y-4">
            {[
              { name: 'Free', price: 'R$ 0,00', features: ['10 mensagens IA/mês', 'Roleta do dia', 'Feed social'] },
              { name: 'Premium', price: 'R$ 19,90', features: ['50 mensagens IA/mês', 'Todas as funcionalidades', 'Suporte prioritário'] },
              { name: 'VIP', price: 'R$ 39,90', features: ['Mensagens IA ilimitadas', 'Acesso antecipado', 'Suporte dedicado'] }
            ].map(plan => (
              <div key={plan.name} className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-white">{plan.name}</h4>
                  <span className="text-primary-400 font-bold">{plan.price}</span>
                </div>
                <ul className="text-gray-400 text-sm space-y-1">
                  {plan.features.map(feature => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
                <Button size="sm" variant="ghost" className="mt-3">
                  Editar
                </Button>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-xl font-semibold text-white mb-4">Configurações Stripe</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Chave Pública</label>
              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <code className="text-gray-300 text-xs">pk_test_*********************</code>
              </div>
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Chave Secreta</label>
              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <code className="text-gray-300 text-xs">sk_test_*********************</code>
              </div>
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Webhook URL</label>
              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <code className="text-gray-300 text-xs">https://api.cinestream.com/webhooks/stripe</code>
              </div>
            </div>
            <Button size="sm">Salvar Configurações</Button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function AdminSettings() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Configurações do Sistema</h2>
      
      <div className="grid gap-6">
        <GlassCard>
          <h3 className="text-xl font-semibold text-white mb-4">IA & API</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Chave API Gemini</label>
              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <code className="text-gray-300 text-xs">AIza*********************</code>
              </div>
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Chave API TMDB</label>
              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <code className="text-gray-300 text-xs">eyJh*********************</code>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Rate Limit IA (req/min)</label>
                <input 
                  type="number" 
                  defaultValue="10" 
                  className="w-20 p-2 bg-white/10 border border-white/20 rounded-lg text-white"
                />
              </div>
              <Button size="sm">Atualizar</Button>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-xl font-semibold text-white mb-4">Moderação Automática</h3>
          <div className="space-y-4">
            {[
              { name: 'Filtro de palavrões', enabled: true },
              { name: 'Detecção de spam', enabled: true },
              { name: 'Verificação de conteúdo adulto', enabled: false },
              { name: 'Rate limiting posts', enabled: true }
            ].map(setting => (
              <div key={setting.name} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white">{setting.name}</span>
                <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
                  setting.enabled ? 'bg-primary-500' : 'bg-gray-600'
                }`}>
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    setting.enabled ? 'transform translate-x-6' : ''
                  }`} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

export default function Admin() {
  const location = useLocation();

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <motion.div 
            className="w-64 space-y-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <GlassCard>
              <nav className="space-y-2">
                {sidebarItems.map(item => {
                  const isActive = item.exact 
                    ? location.pathname === item.path
                    : location.pathname.startsWith(item.path) && item.path !== '/admin';
                  
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                        isActive 
                          ? 'bg-primary-500/20 text-primary-400 border-l-4 border-primary-500' 
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </GlassCard>
          </motion.div>

          {/* Main Content */}
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="usuarios" element={<UserManagement />} />
              <Route path="moderacao" element={<Moderation />} />
              <Route path="planos" element={<PlanManagement />} />
              <Route path="configuracoes" element={<AdminSettings />} />
            </Routes>
          </motion.div>
        </div>
      </div>
    </div>
  );
}