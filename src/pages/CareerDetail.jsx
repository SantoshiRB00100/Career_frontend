import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineArrowLeft, HiOutlineCurrencyDollar, HiOutlineChip, HiOutlineMap, HiOutlineCheckCircle } from 'react-icons/hi';
import { getCareerById } from '../services/api';
import { PageLoader, ErrorMessage, Badge } from '../components/common/UI';

const categoryColors = { 'Web Development': 'indigo', 'AI/ML': 'purple', 'Cyber Security': 'red', 'Data Science': 'blue', 'Cloud': 'amber' };

export default function CareerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getCareerById(id)
      .then(res => setCareer(res.data))
      .catch(err => setError(err.response?.data?.message || 'Career not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-8"><PageLoader /></div>;
  if (error) return <div className="p-8"><ErrorMessage message={error} /></div>;
  if (!career) return null;

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-6 text-sm font-medium">
          <HiOutlineArrowLeft className="w-4 h-4" /> Back to Careers
        </button>
        <div className="card p-6 lg:p-8 mb-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex-1">
              <Badge color={categoryColors[career.category] || 'slate'}>{career.category}</Badge>
              <h1 className="text-2xl lg:text-3xl font-bold text-white mt-3 mb-2">{career.title}</h1>
              <p className="text-slate-400 leading-relaxed">{career.description}</p>
            </div>
            <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-3">
              <HiOutlineCurrencyDollar className="w-5 h-5 text-amber-400" />
              <div>
                <p className="text-xs text-slate-500">Avg. Salary</p>
                <p className="text-amber-400 font-semibold text-sm">{career.salary}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {career.skills?.length > 0 && (
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="card p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <HiOutlineChip className="w-5 h-5 text-indigo-400" />
                <h2 className="section-heading">Required Skills</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {career.skills.map(skill => (
                  <motion.span key={skill} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-sm px-3 py-1.5 rounded-lg font-medium">
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}
          {career.roadmap?.length > 0 && (
            <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="card p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <HiOutlineMap className="w-5 h-5 text-amber-400" />
                <h2 className="section-heading">Learning Roadmap</h2>
              </div>
              <ol className="space-y-3">
                {career.roadmap.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-xs text-indigo-400 font-semibold mt-0.5">
                      {idx + 1}
                    </div>
                    <span className="text-slate-400 text-sm leading-relaxed pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </motion.div>
          )}
        </div>
        <div className="mt-6">
          <Link to="/quiz" className="btn-primary w-full sm:w-auto">
            <HiOutlineCheckCircle className="w-4 h-4" /> Take Career Quiz to confirm your fit
          </Link>
        </div>
      </motion.div>
    </div>
  );
}