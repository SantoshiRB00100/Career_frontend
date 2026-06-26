import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineBriefcase, HiOutlineSearch, HiOutlinePlus, HiOutlineCurrencyDollar, HiArrowRight } from 'react-icons/hi';
import { getCareers } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { PageLoader, ErrorMessage, EmptyState, Badge } from '../components/common/UI';

const categoryColors = { 'Web Development': 'indigo', 'AI/ML': 'purple', 'Cyber Security': 'red', 'Data Science': 'blue', 'Cloud': 'amber' };
const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

export default function Careers() {
  const [careers, setCareers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAdmin } = useAuth();

  useEffect(() => {
    getCareers()
      .then(res => { setCareers(res.data); setFiltered(res.data); })
      .catch(err => setError(err.response?.data?.message || 'Failed to load careers'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(careers.filter(c => c.title.toLowerCase().includes(q) || c.category?.toLowerCase().includes(q) || c.description?.toLowerCase().includes(q)));
  }, [search, careers]);

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="page-title">Career Paths</h1>
          <p className="text-slate-500 text-sm mt-0.5">{careers.length} paths available</p>
        </div>
        {isAdmin && <Link to="/admin" className="btn-primary text-sm"><HiOutlinePlus className="w-4 h-4" /> Add Career</Link>}
      </div>
      <div className="relative mb-6">
        <HiOutlineSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search careers..." className="input-field pl-10" />
      </div>
      {error && <ErrorMessage message={error} />}
      {loading ? <PageLoader /> : filtered.length === 0 ? (
        <EmptyState icon={HiOutlineBriefcase} title="No careers found" description={search ? `No results for "${search}"` : 'No career paths added yet.'} />
      ) : (
        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(career => (
            <motion.div key={career._id} variants={item}>
              <Link to={`/careers/${career._id}`} className="group card p-5 flex flex-col h-full hover:border-slate-600 transition-all duration-200 hover:-translate-y-0.5">
                <div className="flex items-start justify-between mb-3">
                  <Badge color={categoryColors[career.category] || 'slate'}>{career.category}</Badge>
                  <HiArrowRight className="w-4 h-4 text-slate-600 group-hover:text-indigo-400 transition-all mt-0.5" />
                </div>
                <h3 className="text-white font-semibold text-base mb-2 group-hover:text-indigo-300 transition-colors">{career.title}</h3>
                <p className="text-slate-500 text-sm line-clamp-2 flex-1 mb-4">{career.description}</p>
                <div className="flex items-center gap-1.5 text-amber-400 text-sm font-medium">
                  <HiOutlineCurrencyDollar className="w-4 h-4" />{career.salary}
                </div>
                {career.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {career.skills.slice(0, 3).map(skill => (
                      <span key={skill} className="text-xs bg-slate-700/60 text-slate-400 px-2 py-0.5 rounded-md">{skill}</span>
                    ))}
                    {career.skills.length > 3 && <span className="text-xs text-slate-600">+{career.skills.length - 3}</span>}
                  </div>
                )}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}