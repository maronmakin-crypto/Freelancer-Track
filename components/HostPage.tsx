import React, { useState } from 'react';
import { AppData, Course, Host, Quiz, Trainee, UserRole, Slide, Question, CourseStatus, QuizStatus } from '../types';
import Header from './Header';
import MobileMenu from './MobileMenu';
import Modal from './Modal';
import { CloseIcon } from './icons';

type ManageableEntity = 'Courses' | 'Quizzes' | 'Trainees';

const HostPage: React.FC<{
  host: Host;
  appData: AppData;
  onDataChange: (newData: AppData) => void;
  onLogout: () => void;
}> = ({ host, appData, onDataChange, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ManageableEntity>('Courses');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntity, setEditingEntity] = useState<Course | Quiz | Trainee | null>(null);
  const [formState, setFormState] = useState<any>({});
  
  const openModal = (entity: Course | Quiz | Trainee | null = null) => {
    setEditingEntity(entity);
    // Deep copy to prevent direct mutation of state
    setFormState(entity ? JSON.parse(JSON.stringify(entity)) : {});
    setIsModalOpen(true);
  };
  
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingEntity(null);
    setFormState({});
  };

  const handleDelete = (id: number) => {
    if (!window.confirm('Are you sure you want to delete this item? This action cannot be undone.')) return;
    
    let newData = { ...appData };
    if (activeTab === 'Courses') {
      newData.courses = appData.courses.filter(c => c.id !== id);
      newData.trainees = appData.trainees.map(t => ({
          ...t,
          courseProgress: t.courseProgress.filter(cp => cp.courseId !== id)
      }));
    } else if (activeTab === 'Quizzes') {
      newData.quizzes = appData.quizzes.filter(q => q.id !== id);
      newData.trainees = appData.trainees.map(t => ({
          ...t,
          quizAttempts: t.quizAttempts.filter(qa => qa.quizId !== id)
      }));
    } else if (activeTab === 'Trainees') {
      newData.trainees = appData.trainees.filter(t => t.id !== id);
    }
    onDataChange(newData);
  };
  
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };
  
  const handleNestedFormChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, field: 'slides' | 'questions') => {
    const updatedItems = [...formState[field]];
    updatedItems[index] = { ...updatedItems[index], [e.target.name]: e.target.value };
    setFormState({ ...formState, [field]: updatedItems });
  };

  const handleOptionChange = (qIndex: number, oIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const updatedQuestions = [...formState.questions];
    updatedQuestions[qIndex].options[oIndex] = e.target.value;
    setFormState({ ...formState, questions: updatedQuestions });
  }

  const handleCorrectAnswerChange = (qIndex: number, oIndex: number) => {
    const updatedQuestions = [...formState.questions];
    updatedQuestions[qIndex].correctAnswerIndex = oIndex;
    setFormState({ ...formState, questions: updatedQuestions });
  }

  const addNestedItem = (field: 'slides' | 'questions') => {
    const newItem = field === 'slides' 
      ? { id: Date.now(), title: '', content: '' }
      : { id: Date.now(), text: '', options: ['', ''], correctAnswerIndex: 0 };
    setFormState({ ...formState, [field]: [...(formState[field] || []), newItem] });
  };

  const removeNestedItem = (index: number, field: 'slides' | 'questions') => {
    const updatedItems = formState[field].filter((_: any, i: number) => i !== index);
    setFormState({ ...formState, [field]: updatedItems });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let newData = { ...appData };
    const id = editingEntity?.id || Date.now();

    if (activeTab === 'Courses') {
        const updatedCourse = { ...formState, id, slides: formState.slides || [] };
        if (editingEntity) {
            newData.courses = appData.courses.map(c => c.id === id ? updatedCourse : c);
        } else {
            newData.courses = [...appData.courses, updatedCourse];
        }
    } else if (activeTab === 'Quizzes') {
        const updatedQuiz = { ...formState, id, questions: formState.questions || [] };
        if (editingEntity) {
            newData.quizzes = appData.quizzes.map(q => q.id === id ? updatedQuiz : q);
        } else {
            newData.quizzes = [...appData.quizzes, updatedQuiz];
        }
    } else if (activeTab === 'Trainees') {
        const traineeEntity = editingEntity as Trainee | null;
        const updatedTrainee: Trainee = { 
            id,
            fullName: formState.fullName,
            trainingNumber: formState.trainingNumber,
            role: UserRole.Trainee, 
            courseProgress: traineeEntity?.courseProgress || [], 
            quizAttempts: traineeEntity?.quizAttempts || [], 
            sessionIds: traineeEntity?.sessionIds || [] 
        };
        if (editingEntity) {
            newData.trainees = appData.trainees.map(t => t.id === id ? updatedTrainee : t);
        } else {
            newData.trainees = [...appData.trainees, updatedTrainee];
        }
    }
    onDataChange(newData);
    closeModal();
  };

  const renderFormFields = () => {
    switch (activeTab) {
      case 'Courses':
        return <>
          <input name="title" value={formState.title || ''} onChange={handleFormChange} placeholder="Title" required className="w-full p-2 border rounded"/>
          <textarea name="description" value={formState.description || ''} onChange={handleFormChange} placeholder="Description" required className="w-full p-2 border rounded mt-2"/>
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Slides</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
            {(formState.slides || []).map((slide: Slide, index: number) => (
              <div key={slide.id} className="p-3 border rounded bg-slate-50 relative">
                 <button type="button" onClick={() => removeNestedItem(index, 'slides')} className="absolute top-2 right-2 p-1 text-slate-400 hover:text-red-600" aria-label="Remove Slide"><CloseIcon className="w-4 h-4" /></button>
                <input name="title" value={slide.title} onChange={(e) => handleNestedFormChange(index, e, 'slides')} placeholder={`Slide ${index + 1} Title`} className="w-full p-2 border rounded mb-2"/>
                <textarea name="content" value={slide.content} onChange={(e) => handleNestedFormChange(index, e, 'slides')} placeholder="Slide Content" className="w-full p-2 border rounded text-sm"/>
              </div>
            ))}
            </div>
            <button type="button" onClick={() => addNestedItem('slides')} className="mt-2 text-sm text-indigo-600 font-semibold hover:text-indigo-800">Add Slide</button>
          </div>
        </>;
      case 'Quizzes':
        return <>
          <input name="title" value={formState.title || ''} onChange={handleFormChange} placeholder="Title" required className="w-full p-2 border rounded"/>
          <input name="timeLimit" value={formState.timeLimit || ''} onChange={handleFormChange} placeholder="Time Limit (e.g., 30 minutes)" required className="w-full p-2 border rounded mt-2"/>
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Questions</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
            {(formState.questions || []).map((q: Question, qIndex: number) => (
              <div key={q.id} className="p-3 border rounded bg-slate-50 relative">
                <button type="button" onClick={() => removeNestedItem(qIndex, 'questions')} className="absolute top-2 right-2 p-1 text-slate-400 hover:text-red-600" aria-label="Remove Question"><CloseIcon className="w-4 h-4" /></button>
                <textarea name="text" value={q.text} onChange={(e) => handleNestedFormChange(qIndex, e, 'questions')} placeholder={`Question ${qIndex + 1}`} className="w-full p-2 border rounded mb-2"/>
                <div className="space-y-2">
                {q.options.map((opt, oIndex) => (
                  <div key={oIndex} className="flex items-center space-x-2">
                    <input type="radio" name={`correctAnswer-${q.id}`} checked={q.correctAnswerIndex === oIndex} onChange={() => handleCorrectAnswerChange(qIndex, oIndex)} aria-label={`Set option ${oIndex + 1} as correct`}/>
                    <input value={opt} onChange={(e) => handleOptionChange(qIndex, oIndex, e)} placeholder={`Option ${oIndex + 1}`} className="w-full p-2 border rounded text-sm"/>
                  </div>
                ))}
                </div>
              </div>
            ))}
            </div>
            <button type="button" onClick={() => addNestedItem('questions')} className="mt-2 text-sm text-indigo-600 font-semibold hover:text-indigo-800">Add Question</button>
          </div>
        </>;
      case 'Trainees':
        return <>
          <input name="fullName" value={formState.fullName || ''} onChange={handleFormChange} placeholder="Full Name" required className="w-full p-2 border rounded"/>
          <input name="trainingNumber" value={formState.trainingNumber || ''} onChange={handleFormChange} placeholder="Training Number" required className="w-full p-2 border rounded mt-2"/>
        </>;
      default: return null;
    }
  };

  const renderTable = () => {
    const data = appData[activeTab.toLowerCase() as 'courses' | 'quizzes' | 'trainees'];
    const headers = activeTab === 'Courses' ? ['Title', 'Description', 'Slides']
                  : activeTab === 'Quizzes' ? ['Title', 'Time Limit', 'Questions']
                  : ['Full Name', 'Training Number'];

    return (<div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg shadow">
        <thead>
          <tr className="w-full bg-slate-100 text-left text-sm font-semibold text-slate-600">
            {headers.map(h => <th key={h} className="p-3">{h}</th>)}
            <th className="p-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {data.map(item => (
            <tr key={item.id}>
                {activeTab === 'Courses' && <td>{item.title}</td>}
                {activeTab === 'Courses' && <td>{item.description}</td>}
                {activeTab === 'Courses' && <td>{item.slides.length}</td>}

                {activeTab === 'Quizzes' && <td>{item.title}</td>}
                {activeTab === 'Quizzes' && <td>{item.timeLimit}</td>}
                {activeTab === 'Quizzes' && <td>{item.questions.length}</td>}

                {activeTab === 'Trainees' && <td>{item.fullName}</td>}
                {activeTab === 'Trainees' && <td>{item.trainingNumber}</td>}
              <td className="p-3 text-right space-x-2">
                <button onClick={() => openModal(item)} className="text-indigo-600 hover:text-indigo-900 font-medium">Edit</button>
                <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-900 font-medium">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>);
  };

  const renderStyledTable = () => {
    const data = appData[activeTab.toLowerCase() as 'courses' | 'quizzes' | 'trainees'];
    
    let headers: string[] = [];
    if (activeTab === 'Courses') headers = ['Title', 'Description', 'Slides'];
    else if (activeTab === 'Quizzes') headers = ['Title', 'Time Limit', 'Questions'];
    else if (activeTab === 'Trainees') headers = ['Full Name', 'Training Number'];

    return (
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow">
          <thead>
            <tr className="bg-slate-100 text-left text-sm font-semibold text-slate-600">
              {headers.map(h => <th key={h} className="p-4">{h}</th>)}
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {data.map((item: any) => (
              <tr key={item.id} className="hover:bg-slate-50">
                {headers.map(header => {
                  let key = header.toLowerCase().replace(' ', '');
                  let content = item[key];
                  if (header === 'Slides') content = item.slides.length;
                  if (header === 'Questions') content = item.questions.length;
                  if (header === 'Full Name') content = item.fullName;
                  if (header === 'Training Number') content = item.trainingNumber;
                  if (header === 'Time Limit') content = item.timeLimit;
                  
                  return <td key={header} className="p-4 text-sm text-slate-700 whitespace-nowrap">{content}</td>
                })}
                <td className="p-4 text-right space-x-4 whitespace-nowrap">
                  <button onClick={() => openModal(item)} className="font-medium text-indigo-600 hover:text-indigo-800">Edit</button>
                  <button onClick={() => handleDelete(item.id)} className="font-medium text-red-600 hover:text-red-800">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header userName={host.fullName} onMenuToggle={() => setIsMenuOpen(true)} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} onLogout={onLogout} />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-slate-900">Host Dashboard</h1>
          <p className="mt-1 text-slate-500">Manage your learning platform resources.</p>
          
          <div className="mt-6 border-b border-slate-200">
            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
              {(['Courses', 'Quizzes', 'Trainees'] as ManageableEntity[]).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`${activeTab === tab ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-slate-800">Manage {activeTab}</h2>
              <button onClick={() => openModal()} className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 shadow-sm transition-colors">Add New {activeTab.slice(0, -1)}</button>
            </div>
            {renderStyledTable()}
          </div>
        </div>
      </main>
      <Modal isOpen={isModalOpen} onClose={closeModal} title={`${editingEntity ? 'Edit' : 'Add'} ${activeTab.slice(0, -1)}`}>
        <form onSubmit={handleFormSubmit} className="space-y-4">
            {renderFormFields()}
            <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={closeModal} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-lg hover:bg-slate-300">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Save</button>
            </div>
        </form>
      </Modal>
    </div>
  );
};

export default HostPage;