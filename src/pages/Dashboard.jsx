import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';


import api from '../configs/api';
// import toast from 'react-hot-toast';
import {
  FilePenLine,
  LoaderCircle,
  Plus,
  Trash2,
  UploadCloud,
  X
} from 'lucide-react';

const Dashboard = () => {
  const { user, token } = useSelector(state => state.auth);

  const [allResumes, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [editResumeId, setEditResumeId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

//   const user = null;
// const token = null;


  const loadAllResumes = async () => {
    try {
      const { data } = await api.get('/api/users/resumes', {
        headers: { Authorization: token }
      });
      setAllResumes(data.resumes);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    loadAllResumes();
  }, []);

  const createResume = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post(
        '/api/resumes/create',
        { title },
        { headers: { Authorization: token } }
      );
      setShowCreateResume(false);
      setTitle('');
      navigate(`/app/builder/${data.resume._id}`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const uploadResume = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const { data } = await api.post(
        '/api/ai/upload-resume',
        { title, resumeText: 'PDF parsing not implemented' },
        { headers: { Authorization: token } }
      );
      setShowUploadResume(false);
      setTitle('');
      setResumeFile(null);
      navigate(`/app/builder/${data.resumeId}`);
    } catch (error) {
      toast.error(error.message);
    }
    setIsLoading(false);
  };

  const deleteResume = async (id) => {
    if (!window.confirm('Delete resume?')) return;
    try {
      await api.delete(`/api/resumes/delete/${id}`, {
        headers: { Authorization: token }
      });
      setAllResumes(allResumes.filter(r => r._id !== id));
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <p className="mb-4">Welcome, {user?.name}</p>

      <div className="flex gap-4">

        {/* CREATE CARD */}
        <button
          onClick={() => setShowCreateResume(true)}
          className="w-40 h-48 border border-dashed rounded-lg flex flex-col items-center justify-center gap-2"
        >
          <Plus />
          Create Resume
        </button>

        {/* UPLOAD CARD */}
        <button
          onClick={() => setShowUploadResume(true)}
          className="w-40 h-48 border border-dashed rounded-lg flex flex-col items-center justify-center gap-2"
        >
          <UploadCloud />
          Upload Resume
        </button>
      </div>

      {/* RESUME LIST */}
      <div className="mt-6 space-y-3">
        {allResumes.map(resume => (
          <div
            key={resume._id}
            className="flex justify-between items-center border p-3 rounded"
          >
            <span>{resume.title}</span>

            <div className="flex gap-2">
              <button onClick={() => navigate(`/app/builder/${resume._id}`)}>
                <FilePenLine size={18} />
              </button>
              <button onClick={() => deleteResume(resume._id)}>
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE MODAL */}
      {showCreateResume && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
          <form
            onSubmit={createResume}
            className="bg-white p-6 rounded w-80"
          >
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Resume title"
              className="border w-full mb-4 p-2"
              required
            />
            <button className="bg-indigo-600 text-white w-full py-2">
              Create
            </button>
          </form>
        </div>
      )}

      {/* UPLOAD MODAL */}
      {showUploadResume && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
          <form
            onSubmit={uploadResume}
            className="bg-white p-6 rounded w-80"
          >
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Resume title"
              className="border w-full mb-3 p-2"
              required
            />
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setResumeFile(e.target.files[0])}
              className="mb-3"
              required
            />
            <button
              disabled={isLoading}
              className="bg-purple-600 text-white w-full py-2 flex justify-center gap-2"
            >
              {isLoading && <LoaderCircle className="animate-spin" size={16} />}
              Upload
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
