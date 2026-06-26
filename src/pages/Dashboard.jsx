import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineUsers, HiOutlineBriefcase, HiOutlineBookOpen, HiOutlineLightBulb, HiArrowRight, HiOutlineSparkles } from 'react-icons/hi';
import { getDashboardStats } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { StatCard, PageLoader, ErrorMessage } from '../components/common/UI';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const quickLinks = [
  { to: '/careers', icon: HiOutlineBriefcase, label: 'Browse Careers', desc: 'Explore career paths in tech' },
  { to: '/quiz', icon: HiOutlineLightBulb, label: 'Take Career Quiz', desc: 'Find your ideal career fit' },
  { to: '/resources', icon: HiOutlineBookOpen, label: 'Learning Resources', desc: 'Curated courses & guides' },
];

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboardStats()
      .then(res => setStats(res.data))
      .catch(err => setError(err.response?.data?.message || 'Failed to load stats'))
      .finally(() => setLoading(false));
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600/20 via-indigo-500/10 to-transparent border border-indigo-500/20 p-6 lg:p-8">
          <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <HiOutlineSparkles className="w-5 h-5 text-indigo-400" />
              <span className="text-indigo-400 text-sm font-medium">Dashboard</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">{greeting}, {user?.name?.split(' ')[0]}!</h1>
            <p className="text-slate-400 max-w-lg">Ready to shape your career? Explore pathways, take our quiz, and find the resources you need.</p>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="badge bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">{user?.branch}</span>
              <span className="badge bg-slate-700 text-slate-300 border border-slate-600">{user?.year}</span>
              {isAdmin && <span className="badge bg-amber-500/10 text-amber-400 border border-amber-500/20">Admin</span>}
            </div>
          </div>
        </div>
      </motion.div>

      {error && <ErrorMessage message={error} />}
      {loading ? <PageLoader /> : (
        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <motion.div variants={item}><StatCard icon={HiOutlineUsers} label="Total Students" value={stats?.totalUsers ?? '–'} color="indigo" trend="Registered users" /></motion.div>
          <motion.div variants={item}><StatCard icon={HiOutlineBriefcase} label="Career Paths" value={stats?.totalCareers ?? '–'} color="amber" trend="Available tracks" /></motion.div>
          <motion.div variants={item}><StatCard icon={HiOutlineBookOpen} label="Resources" value={stats?.totalResources ?? '–'} color="green" trend="Learning materials" /></motion.div>
        </motion.div>
      )}

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h2 className="section-heading mb-4">Quick access</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickLinks.map(({ to, icon: Icon, label, desc }) => (
            <Link key={to} to={to} className="group card p-5 hover:border-slate-600 transition-all duration-200 hover:-translate-y-0.5">
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-indigo-400" />
                </div>
                <HiArrowRight className="w-4 h-4 text-slate-600 group-hover:text-indigo-400 transition-all" />
              </div>
              <h3 className="font-semibold text-white mb-1">{label}</h3>
              <p className="text-slate-500 text-sm">{desc}</p>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}