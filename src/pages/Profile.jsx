import { motion } from 'framer-motion';
import { HiOutlineUser, HiOutlineMail, HiOutlineAcademicCap, HiOutlineCalendar, HiOutlineShieldCheck } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';
import { Badge } from '../components/common/UI';

const Field = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
    <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
      <Icon className="w-4 h-4 text-indigo-400" />
    </div>
    <div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-sm text-white font-medium">{value}</p>
    </div>
  </div>
);

export default function Profile() {
  const { user, isAdmin } = useAuth();
  if (!user) return null;

  return (
    <div className="p-6 lg:p-8 max-w-2xl mx-auto">
      <h1 className="page-title mb-6">My Profile</h1>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-indigo-600/30 via-purple-600/20 to-transparent" />
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-10 mb-5">
            <div className="w-20 h-20 rounded-2xl bg-indigo-500 border-4 border-slate-800 flex items-center justify-center text-3xl font-bold text-white shadow-xl">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex gap-2 mb-2">
              <Badge color={isAdmin ? 'amber' : 'indigo'}>{user.role}</Badge>
            </div>
          </div>
          <h2 className="text-xl font-bold text-white">{user.name}</h2>
          <p className="text-slate-500 text-sm mb-6">{user.email}</p>
          <div className="grid gap-3">
            <Field icon={HiOutlineUser} label="Full Name" value={user.name} />
            <Field icon={HiOutlineMail} label="Email" value={user.email} />
            <Field icon={HiOutlineAcademicCap} label="Branch" value={user.branch} />
            <Field icon={HiOutlineCalendar} label="Year" value={user.year} />
            <Field icon={HiOutlineShieldCheck} label="Role" value={user.role?.charAt(0).toUpperCase() + user.role?.slice(1)} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}