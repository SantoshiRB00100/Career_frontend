import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineLightBulb, HiArrowRight, HiArrowLeft, HiOutlineCheckCircle, HiOutlineRefresh, HiOutlineBriefcase } from 'react-icons/hi';
import { getQuizQuestions, submitQuiz } from '../services/api';
import { PageLoader, ErrorMessage, Spinner } from '../components/common/UI';

const categoryColors = {
  'Web Development': 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/20',
  'AI/ML': 'bg-purple-500/10 border-purple-500/30 text-purple-300 hover:bg-purple-500/20',
  'Cyber Security': 'bg-red-500/10 border-red-500/30 text-red-300 hover:bg-red-500/20',
  'Data Science': 'bg-blue-500/10 border-blue-500/30 text-blue-300 hover:bg-blue-500/20',
  'Cloud': 'bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20',
};
const selectedStyle = 'ring-2 ring-indigo-500 bg-indigo-500/20 border-indigo-400';

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    getQuizQuestions()
      .then(res => setQuestions(res.data))
      .catch(err => setError(err.response?.data?.message || 'Failed to load quiz'))
      .finally(() => setLoading(false));
  }, []);

  const handleNext = () => {
    if (!selectedOption) return;
    const newAnswers = [...answers, selectedOption.category];
    setAnswers(newAnswers);
    setSelectedOption(null);
    if (currentQ + 1 >= questions.length) {
      setSubmitting(true);
      submitQuiz(newAnswers)
        .then(res => setResult(res.data))
        .catch(() => setError('Failed to submit quiz'))
        .finally(() => setSubmitting(false));
    } else {
      setCurrentQ(currentQ + 1);
    }
  };

  const handleRetry = () => { setCurrentQ(0); setAnswers([]); setSelectedOption(null); setResult(null); };
  const progress = questions.length > 0 ? (currentQ / questions.length) * 100 : 0;

  if (loading) return <div className="p-8"><PageLoader /></div>;

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="page-title">Career Quiz</h1>
        <p className="text-slate-500 text-sm mt-0.5">Discover your ideal career path</p>
      </div>
      {error && <ErrorMessage message={error} />}

      {result && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center mx-auto mb-4">
            <HiOutlineCheckCircle className="w-8 h-8 text-indigo-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Your career fit is</h2>
          <div className="text-3xl font-bold text-gradient mb-4">{result.recommendation}</div>
          <p className="text-slate-400 mb-6">Based on your answers, this track aligns best with your interests.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
            {Object.entries(result.scores).map(([cat, score]) => (
              <div key={cat} className={`card p-3 text-center ${cat === result.recommendation ? 'border-indigo-500/40 bg-indigo-500/5' : ''}`}>
                <p className="text-white font-bold text-xl">{score}</p>
                <p className="text-slate-500 text-xs">{cat}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/careers" className="btn-primary"><HiOutlineBriefcase className="w-4 h-4" />Explore {result.recommendation}</Link>
            <button onClick={handleRetry} className="btn-secondary"><HiOutlineRefresh className="w-4 h-4" /> Retake Quiz</button>
          </div>
        </motion.div>
      )}

      {!result && questions.length === 0 && (
        <div className="card p-8 text-center">
          <p className="text-slate-400">No quiz questions available yet.</p>
        </div>
      )}

      {!result && questions.length > 0 && (
        <div className="card p-6 lg:p-8">
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm text-slate-500 mb-2">
              <span>Question {currentQ + 1} of {questions.length}</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <motion.div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={currentQ} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
              <h2 className="text-xl font-semibold text-white mb-6 leading-snug">{questions[currentQ]?.question}</h2>
              <div className="space-y-3">
                {questions[currentQ]?.options?.map((option, idx) => (
                  <button key={idx} onClick={() => setSelectedOption(option)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-150 text-sm font-medium ${selectedOption === option ? selectedStyle : `${categoryColors[option.category] || 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-700'} border`}`}>
                    <span className="text-slate-500 mr-2">{String.fromCharCode(65 + idx)}.</span>
                    {option.text}
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-700">
            <button onClick={() => { setCurrentQ(Math.max(0, currentQ - 1)); setSelectedOption(null); }} disabled={currentQ === 0} className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed">
              <HiArrowLeft className="w-4 h-4" /> Back
            </button>
            <button onClick={handleNext} disabled={!selectedOption || submitting} className="btn-primary disabled:opacity-30 disabled:cursor-not-allowed">
              {submitting ? <Spinner size="sm" /> : currentQ + 1 === questions.length ? 'Finish' : 'Next'}
              {!submitting && <HiArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}