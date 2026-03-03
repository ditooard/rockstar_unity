import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, Circle, Camera, BookOpen, Image as ImageIcon, Plus, Trash2,
  Trophy, Cloud, CloudOff, Edit3, Save, User, Edit2, LogIn, LogOut, Lock, Globe, Copy, X,
  Coffee, Sparkles
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, onSnapshot, deleteDoc, updateDoc } from 'firebase/firestore';
import bg1 from './assets/bg-1.png';
import bg2 from './assets/bg-2.png';
import iconSteam from './assets/icon-steam.png';

// ==========================================
// ⚠️ KONFIGURASI FIREBASE (PENTING) ⚠️
// ==========================================
const firebaseConfig = {
  apiKey: "AIzaSyBXz71plFhBqrwTnLSUb7YNrrrYF65mVMo",
  authDomain: "rdr2-cms.firebaseapp.com",
  projectId: "rdr2-cms",
  storageBucket: "rdr2-cms.firebasestorage.app",
  messagingSenderId: "109726214469",
  appId: "1:109726214469:web:75f41140dfa15dac8ab62c"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const PUBLIC_UID = "yFbH6iBU55OsDMLBCQVOiW6YzjZ2"; 

// ==========================================
// KOMPONEN 1: LANDING PAGE (PUBLIK / FANS-ROCKSTAR)
// ==========================================
const ShowcaseView = () => {
  const [checklists, setChecklists] = useState([]);
  const [progress, setProgress] = useState({});
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    if (!PUBLIC_UID || PUBLIC_UID === "PASTE_UID_KAMU_DI_SINI") {
      setLoading(false);
      return;
    }

    const checklistRef = doc(db, 'users', PUBLIC_UID, 'data', 'checklists');
    const unsubChecklists = onSnapshot(checklistRef, (docSnap) => {
      if (docSnap.exists()) setChecklists(docSnap.data().phases || []);
    });

    const progressRef = doc(db, 'users', PUBLIC_UID, 'data', 'progress');
    const unsubProgress = onSnapshot(progressRef, (docSnap) => {
      if (docSnap.exists()) setProgress(docSnap.data().checkedItems || {});
    });

    const postsRef = collection(db, 'users', PUBLIC_UID, 'posts');
    const unsubPosts = onSnapshot(postsRef, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      postsData.sort((a, b) => b.timestamp - a.timestamp);
      setPosts(postsData);
      setLoading(false);
    });

    return () => { unsubChecklists(); unsubProgress(); unsubPosts(); };
  }, []);

  const toggleLocalProgress = (itemId) => {
    setProgress(prev => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  if (!PUBLIC_UID || PUBLIC_UID === "PASTE_UID_KAMU_DI_SINI") {
    return (
      <div className="min-h-screen bg-[#1a1814] flex flex-col items-center justify-center text-[#d4c5b9] p-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] pointer-events-none"></div>
        <div className="bg-[#0f0e0b] p-8 md:p-12 rounded-2xl border-2 border-[#4a0e0e] shadow-2xl relative z-10 max-w-lg">
          <Globe className="mx-auto mb-4 text-[#cc0000]" size={48} />
          <h2 className="text-3xl font-black text-[#cc0000] mb-4 uppercase tracking-wide">Jurnal Belum Terhubung</h2>
          <p className="text-[#a39485] mb-6 leading-relaxed">
            Data jurnal tidak ditemukan. Pastikan Anda telah masuk ke <b>Ruang Admin</b>, menyalin UID Anda, dan memasukkannya ke variabel <code className="bg-[#2a2620] px-2 py-1 rounded text-white text-sm">PUBLIC_UID</code>.
          </p>
          <a href="/admin" className="inline-flex items-center gap-2 bg-[#cc0000] hover:bg-[#a00000] text-white px-6 py-3 rounded-lg font-bold transition-colors shadow-lg">
            <Lock size={18} /> Masuk ke Admin
          </a>
        </div>
      </div>
    );
  }

  const totalItems = checklists.reduce((acc, phase) => acc + phase.items.length, 0);
  const completedItems = checklists.reduce((acc, phase) => acc + phase.items.filter(item => progress[item.id]).length, 0);
  const progressPercentage = totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

  return (
    <div className="min-h-screen bg-[#0a0908] text-[#d4c5b9] selection:bg-[#8b0000] selection:text-white pb-20 relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none fixed bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bg1})` }}
      ></div>
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] pointer-events-none fixed"></div>

      {/* Hero Section */}
      <header className="pt-24 pb-6 px-6 text-center relative z-10 border-b border-[#3a352d] bg-gradient-to-b from-[#0a0908] to-transparent">
        <h1 className="text-4xl md:text-6xl font-black tracking-widest text-[#cc0000] uppercase drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)] mb-6">
          RED DEAD REDEMPTION 2
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-[#a39485] italic leading-relaxed">
          Menjelajahi alam liar, memburu buruan legendaris, dan mengabadikan tiap momen epik dari perjalanan santai di Red Dead Redemption 2. 🤠📸
        </p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="text-sm text-[#a39485] uppercase tracking-[0.2em] font-bold">
            Ditulis oleh <span className="text-white tracking-wider">BabaYaga_</span>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a 
              href="https://steamcommunity.com/profiles/76561199350754316/" 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#1b2838] border-2 border-[#66c0f4]/30 text-white text-sm font-bold uppercase tracking-wider hover:border-[#66c0f4] transition-all duration-300 relative group overflow-hidden"
              style={{
                boxShadow: '0 0 15px rgba(102, 192, 244, 0.2)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#66c0f4]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <img src={iconSteam} alt="Steam" className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Steam</span>
              <span className="absolute inset-0 border border-[#66c0f4]/50 rounded-full animate-pulse pointer-events-none group-hover:border-[#66c0f4]"></span>
            </a>
          </div>
        </div>  
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-16 relative z-10">
        {loading ? (
          <div className="text-center text-[#a39485] py-20 flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-[#3a352d] border-t-[#cc0000] rounded-full animate-spin mb-4"></div>
            <p className="italic text-lg">Membuka lembaran jurnal...</p>
          </div>
        ) : (
          <div className="space-y-24">
            <section>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b-2 border-[#4a0e0e] pb-3 mb-8">
                <h2 className="text-3xl text-white inline-flex items-center gap-3">
                  <BookOpen className="text-[#cc0000]" /> Checklist Perjalanan 
                </h2>
                <p className="text-sm text-[#a39485] italic mt-2 md:mt-0">Klik pada tugas untuk menandai progresmu!</p>
              </div>
              
              {checklists.length === 0 ? (
                <div className="text-center py-20 bg-[#201d18]/50 rounded-2xl border border-dashed border-[#3a352d] flex flex-col items-center">
                  <Coffee className="text-[#4a453d] mb-4" size={48} />
                  <h3 className="text-xl text-white mb-2 italic">Halaman Masih Bersih...</h3>
                  <p className="text-[#a39485] max-w-md mx-auto leading-relaxed px-6">
                    Petualanganmu belum tercatat di sini. Ambil kopimu, siapkan kudamu, dan mulailah menulis sejarahmu di dunia Red Dead Redemption 2!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {checklists.map((phase) => {
                    const completed = phase.items.filter(item => progress[item.id]).length;
                    const isDone = phase.items.length > 0 && completed === phase.items.length;
                    return (
                      <div key={phase.id} className={`bg-[#201d18] border border-[#3a352d] p-6 rounded-xl relative overflow-hidden transition-all duration-300 ${isDone ? 'opacity-80' : 'hover:border-[#5a1010]'}`}>
                        {isDone && <div className="absolute -right-10 top-5 bg-green-800 text-white text-[10px] font-black tracking-widest px-12 py-1.5 rotate-45 shadow-lg uppercase">Selesai</div>}
                        <h3 className="text-2xl font-bold text-white mb-1 pr-12">{phase.title}</h3>
                        <p className="text-sm text-[#a39485] mb-5 pb-3 border-b border-[#3a352d]">{completed} dari {phase.items.length} misi diselesaikan</p>
                        <ul className="space-y-1">
                          {phase.items.map(item => (
                            <li key={item.id} className="text-sm group">
                              <label className="flex items-start gap-3 cursor-pointer p-2 rounded-lg hover:bg-[#2a2620] transition-colors" onClick={() => toggleLocalProgress(item.id)}>
                                {progress[item.id] ? (
                                  <CheckCircle2 className="text-green-600 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" size={18} />
                                ) : (
                                  <Circle className="text-[#4a453d] flex-shrink-0 mt-0.5 group-hover:text-[#cc0000] transition-colors" size={18} />
                                )}
                                <span className={`leading-relaxed transition-colors ${progress[item.id] ? 'line-through text-[#6a6256]' : 'text-[#d4c5b9] group-hover:text-white'}`}>
                                  {item.text}
                                </span>
                              </label>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <section>
              <h2 className="text-3xl text-white border-b-2 border-[#4a0e0e] pb-3 mb-8 inline-flex items-center gap-3">
                <Camera className="text-[#cc0000]" /> Jurnal Momen
              </h2>
              
              {posts.length === 0 ? (
                <div className="text-center py-20 bg-[#201d18]/50 rounded-2xl border border-dashed border-[#3a352d] flex flex-col items-center">
                  <Sparkles className="text-[#4a453d] mb-4" size={48} />
                  <h3 className="text-xl text-white mb-2 italic">Menanti Momen Epik...</h3>
                  <p className="text-[#a39485] max-w-md mx-auto leading-relaxed px-6">
                    Belum ada foto yang tertempel di jurnal ini. Jangan lupa untuk mengabadikan pemandangan matahari terbenam atau perkelahian bar yang seru nanti!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {posts.map(post => (
                    <div key={post.id} onClick={() => setSelectedPost(post)} className="bg-[#201d18] rounded-sm p-3 border border-[#3a352d] shadow-[0_10px_20px_rgba(0,0,0,0.5)] transform hover:-translate-y-2 transition-transform duration-300 relative group flex flex-col h-full cursor-pointer">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-3 bg-white/10 rounded-full blur-[1px] z-20"></div>
                      {post.image && (
                        <div className="h-48 w-full overflow-hidden mb-4 border border-[#1a1814] relative">
                          <img src={post.image} alt={post.title} className="w-full h-full object-cover filter brightness-90 group-hover:brightness-110 group-hover:scale-105 transition-all duration-500" />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                            <span className="text-white opacity-0 group-hover:opacity-100 font-bold tracking-widest text-sm drop-shadow-md bg-black/50 px-3 py-1 rounded">LIHAT DETAIL</span>
                          </div>
                        </div>
                      )}
                      <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-[#cc0000] transition-colors">{post.title}</h3>
                      <p className="text-[#a39485] text-sm whitespace-pre-line flex-grow line-clamp-3">{post.content}</p>
                      <div className="mt-4 pt-3 border-t border-[#3a352d] text-xs text-[#cc0000] text-right font-bold">{post.date}</div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {selectedPost && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fadeIn" onClick={() => setSelectedPost(null)}>
          <div className="bg-[#1a1814] border border-[#4a0e0e] rounded-xl max-w-4xl w-full shadow-[0_0_50px_rgba(0,0,0,0.8)] relative flex flex-col max-h-[90vh] overflow-hidden" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedPost(null)} className="absolute top-4 right-4 z-30 bg-black/70 border border-[#3a352d] text-white p-2 rounded-full hover:bg-[#cc0000] hover:border-[#cc0000] transition-colors shadow-lg">
              <X size={20} />
            </button>
            <div className="overflow-y-auto">
              {selectedPost.image && (
                <div className="w-full bg-black flex justify-center items-center border-b border-[#3a352d] relative py-4">
                  <img src={selectedPost.image} className="max-w-full max-h-[60vh] object-contain" alt={selectedPost.title} />
                </div>
              )}
              <div className="p-6 md:p-10 relative z-20">
                <h2 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight drop-shadow-lg">{selectedPost.title}</h2>
                <div className="bg-[#201d18] border border-[#3a352d] p-6 rounded-lg shadow-inner">
                  <p className="text-[#d4c5b9] whitespace-pre-line leading-relaxed text-lg mb-2">{selectedPost.content}</p>
                </div>
                <div className="text-sm text-[#cc0000] font-bold border-t border-[#3a352d] pt-6 mt-6 text-right">Catatan dibuat pada: {selectedPost.date}</div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <footer className="mt-24 py-8 border-t border-[#3a352d] text-center text-[#6a6256] text-sm relative z-10">
        &copy; {new Date().getFullYear()} PT. Analogi Manusia Liar 23 (ANOMALI23) | Dibuat dengan ❤️ untuk para penjelajah dunia Rockstar Games
      </footer>
    </div>
  );
};

// ==========================================
// KOMPONEN 2: CMS ADMIN (MANAJEMEN KONTEN)
// ==========================================
const AdminView = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('checklist');
  const [isEditMode, setIsEditMode] = useState(false);
  const [checklists, setChecklists] = useState([]);
  const [progress, setProgress] = useState({});
  const [posts, setPosts] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newImage, setNewImage] = useState(null);
  const [newPhaseTitle, setNewPhaseTitle] = useState('');
  const [newPhaseDesc, setNewPhaseDesc] = useState('');
  const [newItemText, setNewItemText] = useState({});
  const [editingItem, setEditingItem] = useState(null);
  const [editingPost, setEditingPost] = useState(null);
  const [dialog, setDialog] = useState({ isOpen: false, title: '', message: '', onConfirm: null });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    try { await signInWithPopup(auth, new GoogleAuthProvider()); } 
    catch (error) { alert("Gagal login: " + error.message); }
  };

  const copyUidToClipboard = () => {
    if(user) {
      navigator.clipboard.writeText(user.uid);
      alert("UID Publik berhasil disalin!");
    }
  };

  useEffect(() => {
    if (!user) return;
    const unsubChecklists = onSnapshot(doc(db, 'users', user.uid, 'data', 'checklists'), async (docSnap) => {
      if (docSnap.exists()) setChecklists(docSnap.data().phases || []);
      else await setDoc(docSnap.ref, { phases: [] });
    });
    const unsubProgress = onSnapshot(doc(db, 'users', user.uid, 'data', 'progress'), (docSnap) => {
      if (docSnap.exists()) setProgress(docSnap.data().checkedItems || {});
      else setDoc(docSnap.ref, { checkedItems: {} });
    });
    const unsubPosts = onSnapshot(collection(db, 'users', user.uid, 'posts'), (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a, b) => b.timestamp - a.timestamp);
      setPosts(postsData);
    });
    return () => { unsubChecklists(); unsubProgress(); unsubPosts(); };
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#1a1814] text-[#d4c5b9] flex flex-col justify-center items-center p-6 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-30 pointer-events-none bg-cover bg-center bg-no-repeat fixed"
          style={{ backgroundImage: `url(${bg2})` }}
        ></div>
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] pointer-events-none fixed"></div>
        <a href="/" className="absolute top-6 left-6 text-[#a39485] hover:text-[#cc0000] flex items-center gap-2 font-bold transition-colors z-20 bg-[#0f0e0b]/80 px-4 py-2 rounded-full border border-[#3a352d]">
          <Globe size={16}/> Fans Rockstar Publik
        </a>
        <div className="bg-[#0f0e0b] border border-[#4a0e0e] p-8 md:p-12 rounded-2xl shadow-2xl text-center max-w-md w-full relative z-10">
          <Lock className="mx-auto mb-4 text-[#cc0000]" size={48} />
          <h1 className="text-3xl font-black text-white uppercase mb-4 tracking-wide">Ruang Admin CMS</h1>
          <p className="text-[#a39485] mb-8 italic">Masuk dengan aman untuk mengelola data jurnal perjalananmu.</p>
          <button onClick={loginWithGoogle} className="w-full bg-[#cc0000] hover:bg-[#a00000] text-white px-6 py-4 rounded-lg font-bold flex justify-center items-center gap-3 transition-colors shadow-lg">
            <LogIn size={20} /> Masuk dengan Google
          </button>
        </div>
      </div>
    );
  }

  const toggleItem = async (itemId) => {
    const newProgress = { ...progress, [itemId]: !progress[itemId] };
    setProgress(newProgress);
    await setDoc(doc(db, 'users', user.uid, 'data', 'progress'), { checkedItems: newProgress }, { merge: true });
  };

  const handleAddPhase = async (e) => {
    e.preventDefault();
    if (!newPhaseTitle) return;
    const updatedPhases = [...checklists, { id: `phase_${Date.now()}`, title: newPhaseTitle, description: newPhaseDesc, items: [] }];
    await setDoc(doc(db, 'users', user.uid, 'data', 'checklists'), { phases: updatedPhases });
    setNewPhaseTitle(''); setNewPhaseDesc('');
  };

  const handleAddItem = async (phaseId) => {
    if (!newItemText[phaseId]) return;
    const updatedPhases = checklists.map(phase => phase.id === phaseId ? { ...phase, items: [...phase.items, { id: `item_${Date.now()}`, text: newItemText[phaseId] }] } : phase);
    await setDoc(doc(db, 'users', user.uid, 'data', 'checklists'), { phases: updatedPhases });
    setNewItemText({ ...newItemText, [phaseId]: '' });
  };

  const handleDeletePhase = (phaseId) => setDialog({ isOpen: true, title: 'Hapus Chapter?', message: 'Yakin ingin menghapus Chapter ini beserta semua tugasnya?', onConfirm: async () => {
    await setDoc(doc(db, 'users', user.uid, 'data', 'checklists'), { phases: checklists.filter(p => p.id !== phaseId) });
    setDialog({ isOpen: false });
  }});

  const handleDeleteItem = (phaseId, itemId) => setDialog({ isOpen: true, title: 'Hapus Tugas?', message: 'Yakin ingin menghapus tugas ini secara permanen?', onConfirm: async () => {
    const updatedPhases = checklists.map(p => p.id === phaseId ? { ...p, items: p.items.filter(i => i.id !== itemId) } : p);
    await setDoc(doc(db, 'users', user.uid, 'data', 'checklists'), { phases: updatedPhases });
    setDialog({ isOpen: false });
  }});

  const submitEditItem = async (e) => {
    e.preventDefault();
    const updatedPhases = checklists.map(p => p.id === editingItem.phaseId ? { ...p, items: p.items.map(i => i.id === editingItem.itemId ? { ...i, text: editingItem.text } : i) } : p);
    await setDoc(doc(db, 'users', user.uid, 'data', 'checklists'), { phases: updatedPhases });
    setEditingItem(null);
  };

  const compressImage = (file, callback) => {
    const reader = new FileReader(); reader.readAsDataURL(file);
    reader.onload = e => {
      const img = new Image(); img.src = e.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = img.width > 800 ? 800 / img.width : 1;
        canvas.width = img.width * scale; canvas.height = img.height * scale;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        callback(canvas.toDataURL('image/jpeg', 0.6));
      }
    }
  };

  const handleAddPost = async (e) => {
    e.preventDefault();
    await setDoc(doc(collection(db, 'users', user.uid, 'posts')), { title: newTitle, content: newContent, image: newImage, date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }), timestamp: Date.now() });
    setNewTitle(''); setNewContent(''); setNewImage(null); setIsFormOpen(false);
  };

  const deletePost = (id) => setDialog({ isOpen: true, title: 'Hapus Catatan?', message: 'Yakin ingin menghapus catatan ini? Gambar dan cerita akan hilang selamanya.', onConfirm: async () => {
    await deleteDoc(doc(db, 'users', user.uid, 'posts', id)); setDialog({ isOpen: false });
  }});

  const submitEditPost = async (e) => {
    e.preventDefault();
    await updateDoc(doc(db, 'users', user.uid, 'posts', editingPost.id), { title: editingPost.title, content: editingPost.content, image: editingPost.image });
    setEditingPost(null);
  };

  return (
    <div className="min-h-screen bg-[#1a1814] text-[#d4c5b9] pb-20 relative">
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none fixed bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bg2})` }}
      ></div>
      
      <div className="bg-[#0a0908] px-4 py-2 flex justify-between items-center text-xs border-b border-[#3a352d] shadow-md z-20 relative">
        <div className="flex items-center gap-2 text-[#a39485]">
          <User size={14} /> Logged in: <span className="text-white font-bold">{user.displayName || user.email}</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="/" className="hidden sm:flex items-center gap-1 text-[#a39485] hover:text-[#cc0000] font-bold transition-colors">
            <Globe size={14} /> Lihat Publik
          </a>
          <div className="w-px h-4 bg-[#3a352d] hidden sm:block"></div>
          <button onClick={() => signOut(auth)} className="text-[#a39485] hover:text-[#cc0000] flex items-center gap-1 font-bold transition-colors">
            <LogOut size={14} /> Logout
          </button>
        </div>
      </div>

      <header className="bg-[#0f0e0b] border-b-4 border-[#4a0e0e] pt-10 pb-6 px-6 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h1 className="text-3xl md:text-5xl font-black tracking-wider text-[#cc0000] drop-shadow-lg leading-tight mb-2">Content Management System</h1>
          <p className="text-[#a39485] italic">Red Dead Redemption 2</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-6 relative z-10">
        <div className="flex justify-center mb-6 gap-2 sm:gap-4 border-b border-[#3a352d] pb-px">
          <button onClick={() => setActiveTab('checklist')} className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-t-lg font-bold transition-colors ${activeTab === 'checklist' ? 'bg-[#2a2620] text-white border-t border-x border-[#3a352d]' : 'bg-transparent text-[#a39485] hover:text-white'}`}>
            <BookOpen size={18} /> <span className="hidden sm:inline">Manajemen Checklist</span><span className="sm:hidden">Checklist</span>
          </button>
          <button onClick={() => setActiveTab('cms')} className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-t-lg font-bold transition-colors ${activeTab === 'cms' ? 'bg-[#2a2620] text-white border-t border-x border-[#3a352d]' : 'bg-transparent text-[#a39485] hover:text-white'}`}>
            <Camera size={18} /> <span className="hidden sm:inline">Manajemen Galeri</span><span className="sm:hidden">Galeri</span>
          </button>
        </div>

        {activeTab === 'checklist' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#2a2620] p-6 rounded-xl border border-[#3a352d] shadow-lg flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">Atur Peta Perjalanan</h2>
                <p className="text-sm text-[#a39485]">Tambahkan, centang, atau edit daftar tugas.</p>
              </div>
              <button onClick={() => setIsEditMode(!isEditMode)} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold transition-colors ${isEditMode ? 'bg-[#4a0e0e] text-white' : 'bg-[#1a1814] text-[#a39485] hover:text-white border border-[#3a352d]'}`}>
                {isEditMode ? <><Save size={18} /> Selesai</> : <><Edit3 size={18} /> Edit Mode</>}
              </button>
            </div>

            {isEditMode && (
              <form onSubmit={handleAddPhase} className="bg-[#1f1c16] p-6 rounded-xl border border-dashed border-[#8b0000] shadow-md">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Plus size={18} className="text-[#cc0000]"/> Tambah Chapter Baru</h3>
                <div className="flex flex-col md:flex-row gap-3">
                  <input type="text" required placeholder="Judul (Misal: Chapter 2)" value={newPhaseTitle} onChange={e => setNewPhaseTitle(e.target.value)} className="flex-1 bg-[#1a1814] border border-[#3a352d] rounded-lg px-4 py-3 text-white focus:border-[#cc0000] outline-none" />
                  <input type="text" placeholder="Deskripsi Singkat" value={newPhaseDesc} onChange={e => setNewPhaseDesc(e.target.value)} className="flex-1 bg-[#1a1814] border border-[#3a352d] rounded-lg px-4 py-3 text-white focus:border-[#cc0000] outline-none" />
                  <button type="submit" className="bg-[#cc0000] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#a00000] transition-colors">Buat</button>
                </div>
              </form>
            )}

            <div className="space-y-6">
              {checklists.map((phase) => (
                <div key={phase.id} className="bg-[#201d18] border-l-4 border-[#cc0000] rounded-r-xl p-6 shadow-xl relative group">
                  {isEditMode && (
                    <button onClick={() => handleDeletePhase(phase.id)} className="absolute top-4 right-4 text-red-500 bg-black/30 p-2 rounded-md hover:bg-red-900 hover:text-white transition-colors" title="Hapus Chapter">
                      <Trash2 size={16} />
                    </button>
                  )}
                  <div className="mb-6 pr-10">
                    <h3 className="text-2xl font-bold text-white tracking-wide">{phase.title}</h3>
                    {phase.description && <p className="text-[#a39485] text-sm italic mt-1">{phase.description}</p>}
                  </div>
                  <div className="space-y-2">
                    {phase.items.map(item => (
                      <div key={item.id} className="flex items-center justify-between hover:bg-[#2a2620] rounded-lg transition-colors group/item pr-2">
                        <label className="flex-1 flex items-start gap-4 p-3 cursor-pointer">
                          <div className="mt-0.5 relative flex-shrink-0" onClick={(e) => { e.preventDefault(); toggleItem(item.id); }}>
                            {progress[item.id] ? <CheckCircle2 className="text-green-500" size={24} /> : <Circle className="text-[#5a5246] hover:text-[#cc0000] transition-colors" size={24} />}
                          </div>
                          <span className={`text-lg transition-all duration-300 ${progress[item.id] ? 'line-through text-[#6a6256]' : 'text-[#d4c5b9]'}`}>{item.text}</span>
                        </label>
                        {isEditMode && (
                          <div className="flex gap-1 ml-2 opacity-100 md:opacity-0 group-hover/item:opacity-100 transition-opacity">
                            <button onClick={() => setEditingItem({ phaseId: phase.id, itemId: item.id, text: item.text })} className="text-blue-500 hover:text-white p-2 rounded-md hover:bg-blue-600 transition-colors"><Edit2 size={16}/></button>
                            <button onClick={() => handleDeleteItem(phase.id, item.id)} className="text-red-500 hover:text-white p-2 rounded-md hover:bg-red-600 transition-colors"><Trash2 size={16}/></button>
                          </div>
                        )}
                      </div>
                    ))}
                    {isEditMode && (
                      <div className="flex gap-2 mt-4 ml-10">
                        <input type="text" placeholder="Ketik tugas baru..." value={newItemText[phase.id] || ''} onChange={e => setNewItemText({...newItemText, [phase.id]: e.target.value})} onKeyDown={e => e.key === 'Enter' && handleAddItem(phase.id)} className="flex-1 bg-[#1a1814] border border-[#3a352d] rounded-lg px-4 py-2 text-white focus:border-[#cc0000] outline-none" />
                        <button onClick={() => handleAddItem(phase.id)} className="bg-[#2a2620] hover:bg-[#3a352d] text-white px-4 py-2 rounded-lg border border-[#3a352d] transition-colors"><Plus size={20}/></button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'cms' && (
          <div className="animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 bg-[#2a2620] p-6 rounded-xl border border-[#3a352d] shadow-lg gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">Kelola Momen & Catatan</h2>
                <p className="text-sm text-[#a39485]">Unggah gambar dan tulis kisah perjalananmu di sini.</p>
              </div>
              <button onClick={() => setIsFormOpen(!isFormOpen)} className="bg-[#cc0000] hover:bg-[#a00000] text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-lg w-full md:w-auto justify-center">
                {isFormOpen ? 'Batal' : <><Plus size={20} /> Buat Catatan Baru</>}
              </button>
            </div>

            {isFormOpen && (
              <form onSubmit={handleAddPost} className="bg-[#201d18] border border-[#3a352d] rounded-xl p-6 mb-10 shadow-2xl">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-[#a39485]">Judul Momen</label>
                    <input type="text" required value={newTitle} onChange={e => setNewTitle(e.target.value)} className="w-full bg-[#1a1814] border border-[#3a352d] rounded-lg px-4 py-3 text-white focus:border-[#cc0000] outline-none" placeholder="Contoh: Berhasil dapat Perfect Panther!" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-[#a39485]">Kisah / Tips</label>
                    <textarea required value={newContent} onChange={e => setNewContent(e.target.value)} rows="4" className="w-full bg-[#1a1814] border border-[#3a352d] rounded-lg px-4 py-3 text-white focus:border-[#cc0000] outline-none resize-none" placeholder="Ceritakan bagaimana kamu mendapatkannya..."></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-[#a39485]">Unggah Foto</label>
                    <div className="flex items-center gap-4">
                      <label className="cursor-pointer bg-[#2a2620] hover:bg-[#3a352d] border border-[#3a352d] border-dashed rounded-lg p-6 flex flex-col items-center justify-center w-full transition-colors">
                        <ImageIcon size={32} className="text-[#a39485] mb-2" />
                        <span className="text-sm text-[#a39485] font-bold">Klik untuk Pilih Gambar</span>
                        <input type="file" accept="image/*" className="hidden" onChange={e => e.target.files[0] && compressImage(e.target.files[0], setNewImage)} />
                      </label>
                      {newImage && (
                        <div className="relative w-32 h-32 rounded-lg overflow-hidden border-2 border-[#cc0000] flex-shrink-0 shadow-lg">
                          <img src={newImage} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="pt-2 flex justify-end">
                    <button type="submit" className="bg-[#cc0000] hover:bg-[#a00000] text-white px-8 py-3 rounded-lg font-bold shadow-lg transition-colors w-full md:w-auto">Unggah ke Galeri</button>
                  </div>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {posts.map(post => (
                <div key={post.id} className="bg-[#201d18] rounded-xl border border-[#3a352d] overflow-hidden shadow-xl flex flex-col group relative">
                  <div className="absolute top-4 right-4 flex gap-2 z-20 md:opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => setEditingPost(post)} className="bg-black/70 p-2.5 rounded-full text-white hover:bg-blue-600 transition-colors shadow-lg" title="Edit"><Edit2 size={18} /></button>
                    <button onClick={() => deletePost(post.id)} className="bg-black/70 p-2.5 rounded-full text-white hover:bg-red-600 transition-colors shadow-lg" title="Hapus"><Trash2 size={18} /></button>
                  </div>
                  {post.image && (
                    <div className="h-56 w-full overflow-hidden border-b border-[#3a352d] relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#201d18] to-transparent opacity-50 z-10"></div>
                      <img src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-grow relative z-10">
                    <h3 className="text-xl font-bold text-white mb-3">{post.title}</h3>
                    <p className="text-[#d4c5b9] mb-4 flex-grow whitespace-pre-line leading-relaxed">{post.content}</p>
                    <div className="text-xs text-[#8b0000] font-bold mt-auto pt-4 border-t border-[#3a352d]">Ditulis pada: {post.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {dialog.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#201d18] border border-[#3a352d] rounded-2xl p-8 max-w-sm w-full shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-2">{dialog.title}</h3>
            <p className="text-[#a39485] mb-8 leading-relaxed">{dialog.message}</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDialog({isOpen: false})} className="px-5 py-2.5 rounded-lg font-bold text-[#a39485] hover:text-white hover:bg-[#2a2620] transition-colors">Batal</button>
              <button onClick={dialog.onConfirm} className="bg-[#cc0000] hover:bg-[#a00000] text-white px-5 py-2.5 rounded-lg font-bold transition-colors shadow-lg">Ya, Hapus</button>
            </div>
          </div>
        </div>
      )}

      {editingItem && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <form onSubmit={submitEditItem} className="bg-[#201d18] p-8 rounded-2xl border border-[#3a352d] w-full max-w-lg shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-4">Edit Tugas</h3>
            <input type="text" required value={editingItem.text} onChange={e => setEditingItem({...editingItem, text: e.target.value})} className="w-full bg-[#1a1814] border border-[#3a352d] text-white px-4 py-3 rounded-lg mb-6 focus:border-[#cc0000] outline-none" />
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setEditingItem(null)} className="px-5 py-2.5 rounded-lg font-bold text-[#a39485] hover:text-white hover:bg-[#2a2620] transition-colors">Batal</button>
              <button type="submit" className="bg-[#cc0000] hover:bg-[#a00000] text-white px-5 py-2.5 rounded-lg font-bold shadow-lg transition-colors">Simpan</button>
            </div>
          </form>
        </div>
      )}

      {editingPost && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <form onSubmit={submitEditPost} className="bg-[#201d18] p-8 rounded-2xl border border-[#3a352d] w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-white mb-6">Edit Catatan Galeri</h3>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-bold mb-2 text-[#a39485]">Judul</label>
                <input type="text" required value={editingPost.title} onChange={e => setEditingPost({...editingPost, title: e.target.value})} className="w-full bg-[#1a1814] border border-[#3a352d] text-white px-4 py-3 rounded-lg focus:border-[#cc0000] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 text-[#a39485]">Kisah / Tips</label>
                <textarea required value={editingPost.content} onChange={e => setEditingPost({...editingPost, content: e.target.value})} className="w-full bg-[#1a1814] border border-[#3a352d] text-white px-4 py-3 rounded-lg focus:border-[#cc0000] outline-none resize-none" rows="4"></textarea>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 text-[#a39485]">Ubah Foto</label>
                <div className="flex items-center gap-4">
                  <label className="cursor-pointer bg-[#2a2620] hover:bg-[#3a352d] border border-[#3a352d] border-dashed rounded-lg p-4 flex flex-col items-center justify-center w-full transition-colors">
                    <ImageIcon size={24} className="text-[#a39485] mb-1" />
                    <span className="text-xs text-[#a39485] font-bold">Ganti Gambar</span>
                    <input type="file" accept="image/*" className="hidden" onChange={e => e.target.files[0] && compressImage(e.target.files[0], base64 => setEditingPost({...editingPost, image: base64}))} />
                  </label>
                  {editingPost.image && (
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden border-2 border-[#cc0000] flex-shrink-0 group">
                      <img src={editingPost.image} className="w-full h-full object-cover" />
                      <button type="button" onClick={() => setEditingPost({...editingPost, image: null})} className="absolute inset-0 bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" title="Hapus Gambar"><Trash2 size={20} /></button>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setEditingPost(null)} className="px-5 py-2.5 rounded-lg font-bold text-[#a39485] hover:text-white hover:bg-[#2a2620] transition-colors">Batal</button>
              <button type="submit" className="bg-[#cc0000] hover:bg-[#a00000] text-white px-5 py-2.5 rounded-lg font-bold shadow-lg transition-colors">Simpan Perubahan</button>
            </div>
          </form>
        </div>
      )}
      
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
      `}</style>
    </div>
  );
};

export default function App() {
  const getRoute = () => {
    const path = window.location.pathname;
    const hash = window.location.hash;
    if (path.includes('/admin') || hash.includes('admin')) {
      return 'admin';
    }
    return 'fans-rockstar';
  };

  const [view, setView] = useState(getRoute());

  useEffect(() => {
    const handleNavigation = () => {
      setView(getRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleNavigation);
    window.addEventListener('popstate', handleNavigation);
    return () => {
      window.removeEventListener('hashchange', handleNavigation);
      window.removeEventListener('popstate', handleNavigation);
    };
  }, []);

  return view === 'fans-rockstar' ? <ShowcaseView /> : <AdminView />;
}