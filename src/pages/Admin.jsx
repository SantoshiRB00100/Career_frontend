import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlinePlus, HiOutlineTrash, HiOutlinePencil, HiOutlineBriefcase, HiOutlineBookOpen, HiOutlineLightBulb, HiOutlineCheck } from 'react-icons/hi';
import { getCareers, createCareer, updateCareer, deleteCareer, getResources, createResource, deleteResource, getQuizQuestions, createQuestion } from '../services/api';
import { PageLoader, ErrorMessage, Modal, ConfirmDialog, Badge, Spinner } from '../components/common/UI';

const CAREER_DEFAULTS = { title: '', category: '', description: '', salary: '', skills: '', roadmap: '' };
const CATEGORIES = ['Web Development', 'AI/ML', 'Cyber Security', 'Data Science', 'Cloud'];
const TABS = [
  { id: 'careers', label: 'Careers', icon: HiOutlineBriefcase },
  { id: 'resources', label: 'Resources', icon: HiOutlineBookOpen },
  { id: 'quiz', label: 'Quiz Questions', icon: HiOutlineLightBulb },
];

function CareerForm({ initial = CAREER_DEFAULTS, onSave, onCancel, loading }) {
  const [form, setForm] = useState({
    ...initial,
    skills: Array.isArray(initial.skills) ? initial.skills.join(', ') : initial.skills,
    roadmap: Array.isArray(initial.roadmap) ? initial.roadmap.join('\n') : initial.roadmap,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, skills: form.skills.split(',').map(s => s.trim()).filter(Boolean), roadmap: form.roadmap.split('\n').map(s => s.trim()).filter(Boolean) });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {[{ name: 'title', label: 'Title', placeholder: 'e.g. Full Stack Developer' }, { name: 'category', label: 'Category', placeholder: 'e.g. Web Development' }, { name: 'salary', label: 'Salary Range', placeholder: 'e.g. ₹6–15 LPA' }].map(f => (
        <div key={f.name}>
          <label className="label">{f.label}</label>
          <input type="text" value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} placeholder={f.placeholder} required className="input-field" />
        </div>
      ))}
      <div>
        <label className="label">Description</label>
        <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} required className="input-field resize-none" />
      </div>
      <div>
        <label className="label">Skills (comma-separated)</label>
        <input type="text" value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })} placeholder="React, Node.js, MongoDB" className="input-field" />
      </div>
      <div>
        <label className="label">Roadmap (one step per line)</label>
        <textarea value={form.roadmap} onChange={e => setForm({ ...form, roadmap: e.target.value })} rows={4} className="input-field resize-none" />
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1">Cancel</button>
        <button type="submit" disabled={loading} className="btn-primary flex-1">
          {loading ? <Spinner size="sm" /> : <><HiOutlineCheck className="w-4 h-4" /> Save</>}
        </button>
      </div>
    </form>
  );
}

function ResourceForm({ onSave, onCancel, loading }) {
  const [form, setForm] = useState({ title: '', category: '', type: '', link: '', description: '' });
  return (
    <form onSubmit={e => { e.preventDefault(); onSave(form); }} className="space-y-4">
      {[{ name: 'title', label: 'Title', placeholder: 'React Complete Guide' }, { name: 'link', label: 'Link / URL', placeholder: 'https://...' }, { name: 'category', label: 'Category', placeholder: 'Web Development' }, { name: 'type', label: 'Type', placeholder: 'Course / Article / Video' }].map(f => (
        <div key={f.name}>
          <label className="label">{f.label}</label>
          <input type="text" value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} placeholder={f.placeholder} required className="input-field" />
        </div>
      ))}
      <div>
        <label className="label">Description</label>
        <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} required className="input-field resize-none" />
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1">Cancel</button>
        <button type="submit" disabled={loading} className="btn-primary flex-1">
          {loading ? <Spinner size="sm" /> : <><HiOutlineCheck className="w-4 h-4" /> Save</>}
        </button>
      </div>
    </form>
  );
}

function QuestionForm({ onSave, onCancel, loading }) {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState([{ text: '', category: '' }, { text: '', category: '' }, { text: '', category: '' }, { text: '', category: '' }]);
  const updateOption = (i, field, val) => { const u = [...options]; u[i] = { ...u[i], [field]: val }; setOptions(u); };

  return (
    <form onSubmit={e => { e.preventDefault(); onSave({ question, options: options.filter(o => o.text && o.category) }); }} className="space-y-4">
      <div>
        <label className="label">Question</label>
        <textarea value={question} onChange={e => setQuestion(e.target.value)} rows={2} required className="input-field resize-none" placeholder="What type of problem do you enjoy solving?" />
      </div>
      <div className="space-y-3">
        <label className="label">Options</label>
        {options.map((opt, i) => (
          <div key={i} className="flex gap-2">
            <input type="text" value={opt.text} onChange={e => updateOption(i, 'text', e.target.value)} placeholder={`Option ${String.fromCharCode(65 + i)}`} className="input-field flex-1" />
            <select value={opt.category} onChange={e => updateOption(i, 'category', e.target.value)} className="input-field w-40 flex-shrink-0">
              <option value="">Category</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        ))}
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1">Cancel</button>
        <button type="submit" disabled={loading} className="btn-primary flex-1">
          {loading ? <Spinner size="sm" /> : <><HiOutlineCheck className="w-4 h-4" /> Save</>}
        </button>
      </div>
    </form>
  );
}

export default function Admin() {
  const [tab, setTab] = useState('careers');
  const [careers, setCareers] = useState([]);
  const [resources, setResources] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [addCareerOpen, setAddCareerOpen] = useState(false);
  const [editCareer, setEditCareer] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteType, setDeleteType] = useState('');
  const [addResourceOpen, setAddResourceOpen] = useState(false);
  const [addQuestionOpen, setAddQuestionOpen] = useState(false);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [c, r, q] = await Promise.all([getCareers(), getResources(), getQuizQuestions()]);
      setCareers(c.data); setResources(r.data); setQuestions(q.data);
    } catch { setError('Failed to load data'); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadAll(); }, []);

  const handleCreateCareer = async (data) => { setSaving(true); try { await createCareer(data); await loadAll(); setAddCareerOpen(false); } catch (e) { setError(e.response?.data?.message || 'Error'); } finally { setSaving(false); } };
  const handleUpdateCareer = async (data) => { setSaving(true); try { await updateCareer(editCareer._id, data); await loadAll(); setEditCareer(null); } catch (e) { setError(e.response?.data?.message || 'Error'); } finally { setSaving(false); } };
  const handleDelete = async () => { setSaving(true); try { if (deleteType === 'career') await deleteCareer(deleteTarget._id); if (deleteType === 'resource') await deleteResource(deleteTarget._id); await loadAll(); setDeleteTarget(null); } catch (e) { setError(e.response?.data?.message || 'Error'); } finally { setSaving(false); } };
  const handleCreateResource = async (data) => { setSaving(true); try { await createResource(data); await loadAll(); setAddResourceOpen(false); } catch (e) { setError(e.response?.data?.message || 'Error'); } finally { setSaving(false); } };
  const handleCreateQuestion = async (data) => { setSaving(true); try { await createQuestion(data); await loadAll(); setAddQuestionOpen(false); } catch (e) { setError(e.response?.data?.message || 'Error'); } finally { setSaving(false); } };

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="page-title">Admin Panel</h1>
        <p className="text-slate-500 text-sm mt-0.5">Manage all portal content</p>
      </div>
      {error && <div className="mb-4"><ErrorMessage message={error} /></div>}

      <div className="flex gap-1 bg-slate-800 rounded-xl p-1 w-fit mb-6">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${tab === id ? 'bg-indigo-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}>
            <Icon className="w-4 h-4" />{label}
          </button>
        ))}
      </div>

      {loading ? <PageLoader /> : (
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          {tab === 'careers' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="text-slate-500 text-sm">{careers.length} careers</p>
                <button onClick={() => setAddCareerOpen(true)} className="btn-primary text-sm"><HiOutlinePlus className="w-4 h-4" /> Add Career</button>
              </div>
              <div className="space-y-3">
                {careers.map(career => (
                  <div key={career._id} className="card p-4 flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-white font-medium text-sm">{career.title}</h3>
                        <Badge color="indigo">{career.category}</Badge>
                      </div>
                      <p className="text-slate-500 text-xs truncate">{career.description}</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button onClick={() => setEditCareer(career)} className="p-2 text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors"><HiOutlinePencil className="w-4 h-4" /></button>
                      <button onClick={() => { setDeleteTarget(career); setDeleteType('career'); }} className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"><HiOutlineTrash className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
                {careers.length === 0 && <p className="text-slate-500 text-sm text-center py-8">No careers yet.</p>}
              </div>
            </div>
          )}

          {tab === 'resources' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="text-slate-500 text-sm">{resources.length} resources</p>
                <button onClick={() => setAddResourceOpen(true)} className="btn-primary text-sm"><HiOutlinePlus className="w-4 h-4" /> Add Resource</button>
              </div>
              <div className="space-y-3">
                {resources.map(r => (
                  <div key={r._id} className="card p-4 flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-white font-medium text-sm">{r.title}</h3>
                        <Badge color="slate">{r.type}</Badge>
                        <Badge color="indigo">{r.category}</Badge>
                      </div>
                      <p className="text-slate-500 text-xs truncate">{r.description}</p>
                    </div>
                    <button onClick={() => { setDeleteTarget(r); setDeleteType('resource'); }} className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors flex-shrink-0"><HiOutlineTrash className="w-4 h-4" /></button>
                  </div>
                ))}
                {resources.length === 0 && <p className="text-slate-500 text-sm text-center py-8">No resources yet.</p>}
              </div>
            </div>
          )}

          {tab === 'quiz' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="text-slate-500 text-sm">{questions.length} questions</p>
                <button onClick={() => setAddQuestionOpen(true)} className="btn-primary text-sm"><HiOutlinePlus className="w-4 h-4" /> Add Question</button>
              </div>
              <div className="space-y-3">
                {questions.map((q, idx) => (
                  <div key={q._id} className="card p-4">
                    <div className="flex items-start gap-3">
                      <span className="text-xs text-slate-600 bg-slate-800 border border-slate-700 rounded-md px-2 py-1 mt-0.5 flex-shrink-0">Q{idx + 1}</span>
                      <div>
                        <p className="text-white text-sm mb-2">{q.question}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {q.options?.map((opt, i) => (
                            <span key={i} className="text-xs bg-slate-800 border border-slate-700 text-slate-400 px-2 py-0.5 rounded">
                              {opt.text} <span className="text-slate-600">({opt.category})</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {questions.length === 0 && <p className="text-slate-500 text-sm text-center py-8">No questions yet.</p>}
              </div>
            </div>
          )}
        </motion.div>
      )}

      <Modal isOpen={addCareerOpen} onClose={() => setAddCareerOpen(false)} title="Add New Career">
        <CareerForm onSave={handleCreateCareer} onCancel={() => setAddCareerOpen(false)} loading={saving} />
      </Modal>
      <Modal isOpen={!!editCareer} onClose={() => setEditCareer(null)} title="Edit Career">
        {editCareer && <CareerForm initial={editCareer} onSave={handleUpdateCareer} onCancel={() => setEditCareer(null)} loading={saving} />}
      </Modal>
      <Modal isOpen={addResourceOpen} onClose={() => setAddResourceOpen(false)} title="Add New Resource">
        <ResourceForm onSave={handleCreateResource} onCancel={() => setAddResourceOpen(false)} loading={saving} />
      </Modal>
      <Modal isOpen={addQuestionOpen} onClose={() => setAddQuestionOpen(false)} title="Add Quiz Question">
        <QuestionForm onSave={handleCreateQuestion} onCancel={() => setAddQuestionOpen(false)} loading={saving} />
      </Modal>
      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} loading={saving}
        title={`Delete ${deleteType}`} message={`Are you sure you want to delete "${deleteTarget?.title}"? This cannot be undone.`} />
    </div>
  );
}