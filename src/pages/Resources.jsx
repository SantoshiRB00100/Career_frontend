import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineBookOpen, HiOutlineSearch, HiOutlineExternalLink, HiOutlineFilter, HiOutlinePlus } from 'react-icons/hi';
import { getResources } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { PageLoader, ErrorMessage, EmptyState, Badge } from '../components/common/UI';

const typeColors = { 'Course': 'indigo', 'Video': 'red', 'Article': 'blue', 'Book': 'green', 'Tool': 'amber', 'Documentation': 'purple' };
const categoryColors = { 'Web Development': 'indigo', 'AI/ML': 'purple', 'Cyber Security': 'red', 'Data Science': 'blue', 'Cloud': 'amber' };
const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } };

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAdmin } = useAuth();

  useEffect(() => {
    getResources()
      .then(res => { setResources(res.data); setFiltered(res.data); })
      .catch(err => setError(err.response?.data?.message || 'Failed to load resources'))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(resources.map(r => r.category))];

  useEffect(() => {
    let result = resources;
    if (categoryFilter !== 'All') result = result.filter(r => r.category === categoryFilter);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(r => r.title.toLowerCase().includes(q) || r.description?.toLowerCase().includes(q));
    }
    setFiltered(result);
  }, [search, categoryFilter, resources]);

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="page-title">Learning Resources</h1>
          <p className="text-slate-500 text-sm mt-0.5">{resources.length} resources curated for you</p>
        </div>
        {isAdmin && <Link to="/admin" className="btn-primary text-sm"><HiOutlinePlus className="w-4 h-4" /> Add Resource</Link>}
      </div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <HiOutlineSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search resources..." className="input-field pl-10" />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <HiOutlineFilter className="w-4 h-4 text-slate-500 flex-shrink-0" />
          {categories.map(cat => (
            <button key={cat} onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex-shrink-0 ${categoryFilter === cat ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>
      {error && <ErrorMessage message={error} />}
      {loading ? <PageLoader /> : filtered.length === 0 ? (
        <EmptyState icon={HiOutlineBookOpen} title="No resources found" description="Try adjusting your filters." />
      ) : (
        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(resource => (
            <motion.div key={resource._id} variants={item}>
              <a href={resource.link} target="_blank" rel="noopener noreferrer"
                className="group card p-5 flex flex-col h-full hover:border-slate-600 transition-all duration-200 hover:-translate-y-0.5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex gap-2 flex-wrap">
                    <Badge color={typeColors[resource.type] || 'slate'}>{resource.type}</Badge>
                    <Badge color={categoryColors[resource.category] || 'slate'}>{resource.category}</Badge>
                  </div>
                  <HiOutlineExternalLink className="w-4 h-4 text-slate-600 group-hover:text-indigo-400 transition-colors flex-shrink-0 mt-0.5" />
                </div>
                <h3 className="text-white font-semibold mb-2 group-hover:text-indigo-300 transition-colors">{resource.title}</h3>
                <p className="text-slate-500 text-sm line-clamp-3 flex-1">{resource.description}</p>
              </a>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}