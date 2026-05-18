"use client";

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const deletedIdFromUrl = searchParams.get('deletedId');
  
  const [notes, setNotes] = useState([
    { id: 1, title: "Catatan bisnis", desc: "Rencana strategi pemasaran.", date: "24 April 2026" },
    { id: 2, title: "Info PBO", desc: "Materi penting yang harus dipelajari.", date: "25 April 2026" },
    { id: 3, title: "Jadwal posting art", desc: "Jadwal unggahan konten visual.", date: "26 April 2026" },
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [editingNoteId, setEditingNoteId] = useState(null);

  const resetForm = () => {
    setNewTitle("");
    setNewDesc("");
    setEditingNoteId(null);
  };

  const handleSave = () => {
    if (newTitle.trim() === "") return;

    if (editingNoteId) {
      setNotes(notes.map((note) =>
        note.id === editingNoteId
          ? { ...note, title: newTitle, desc: newDesc }
          : note
      ));
    } else {h
      const newNote = {
        id: Date.now(),
        title: newTitle,
        desc: newDesc,
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      };

      setNotes([newNote, ...notes]);
    }

    resetForm();
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm("Apakah mau menghapus?");
    if (!confirmed) return;

    setNotes(notes.filter((note) => note.id !== id));
    const url = new URL(window.location.href);
    url.searchParams.set('deletedId', id);
    router.replace(url.pathname + url.search);
  };

  const handleEdit = (note) => {
    setEditingNoteId(note.id);
    setNewTitle(note.title);
    setNewDesc(note.desc || "");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    resetForm();
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-200 via-pink-50 to-white text-slate-800 font-sans p-6 md:p-12 relative">
      <header className="max-w-4xl mx-auto flex flex-col items-center text-center mb-12">
        <h1 className="text-4xl font-black tracking-tighter text-pink-600 mb-2 drop-shadow-sm">
          APLIKASI NOTES
        </h1>
        <p className="text-lg font-semibold text-slate-600">
          Kelas: <span className="text-pink-500 bg-white px-3 py-1 rounded-full shadow-sm">XI PPLG 2</span>
        </p>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="mt-8 px-10 py-3 bg-pink-500 text-white font-bold rounded-xl hover:bg-pink-600 transition-all shadow-lg shadow-pink-300 active:scale-95 border-2 border-white"
        >
          + Tambah Catatan Baru
        </button>
      </header>

      <main className="max-w-4xl mx-auto flex flex-col gap-3">
        {deletedIdFromUrl && (
          <div className="rounded-2xl border border-pink-200 bg-pink-50 px-5 py-4 text-sm text-pink-700">
            Notifikasi URL: catatan ID {deletedIdFromUrl} telah dihapus.
          </div>
        )}

        {notes.map((note) => (
          <div 
            key={note.id}
            className="group flex flex-col p-5 bg-white/90 border-l-8 border-pink-400 rounded-r-2xl shadow-sm hover:shadow-md hover:translate-x-2 transition-all"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-700 group-hover:text-pink-600 transition-colors">
                  {note.title}
                </h3>
                <p className="text-xs text-slate-400 font-medium tracking-wide mb-3">
                  Dibuat pada: {note.date}
                </p>
                {note.desc && (
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {note.desc}
                  </p>
                )}
              </div>

              <div className="flex flex-col items-end gap-2">
                <button
                  onClick={() => handleEdit(note)}
                  className="px-3 py-2 text-xs font-semibold text-pink-600 bg-pink-50 rounded-2xl border border-pink-200 hover:bg-pink-100 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="px-3 py-2 text-xs font-semibold text-white bg-slate-500 rounded-2xl hover:bg-slate-600 transition"
                >
                  Hapus
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-pink-900/20 backdrop-blur-md" onClick={closeModal}></div>
          
          <div className="relative bg-white w-full max-w-md p-8 rounded-[2rem] shadow-2xl border-4 border-pink-50">
            <h2 className="text-2xl font-black mb-6 text-pink-600">Buat Catatan</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase mb-2 ml-1">Judul Catatan</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ketik judul di sini..."
                  className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:outline-none focus:border-pink-400 transition-all"
                />
              </div>
              
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase mb-2 ml-1">Deskripsi Singkat</label>
                <textarea 
                  rows="3" 
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Tulis deskripsi..."
                  className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:outline-none focus:border-pink-400 transition-all"
                ></textarea>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button onClick={closeModal} className="flex-1 py-4 text-slate-400 font-bold hover:bg-slate-50 rounded-2xl transition-colors">
                Batal
              </button>
              <button 
                onClick={handleSave}
                className="flex-1 py-4 bg-pink-500 text-white rounded-2xl font-bold hover:bg-pink-600 shadow-lg shadow-pink-100 transition-all"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}