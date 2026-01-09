import React, { useState, useEffect } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("teachers"); // "teachers", "subjects", or "gallery"

  // --- COMMON STYLES/COLORS ---
  const textColor = "#64ffda";

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={{ color: textColor }}>VIDASWIN Admin Dashboard</h1>
        <div style={styles.tabContainer}>
          <button 
            style={activeTab === "teachers" ? styles.activeTabBtn : styles.tabBtn} 
            onClick={() => setActiveTab("teachers")}
          >
            Staff Management
          </button>
          <button 
            style={activeTab === "subjects" ? styles.activeTabBtn : styles.tabBtn} 
            onClick={() => setActiveTab("subjects")}
          >
            Subject Management
          </button>
          <button 
            style={activeTab === "gallery" ? styles.activeTabBtn : styles.tabBtn} 
            onClick={() => setActiveTab("gallery")}
          >
            Gallery Management
          </button>
        </div>
      </header>

      <div style={styles.content}>
        {activeTab === "teachers" && <TeacherManager />}
        {activeTab === "subjects" && <SubjectManager />}
        {activeTab === "gallery" && <GalleryManager />}
      </div>
    </div>
  );
}

// ==========================================
// 1. TEACHER MANAGEMENT COMPONENT
// ==========================================
function TeacherManager() {
  const [teachers, setTeachers] = useState([]);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [degree, setDegree] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchTeachers(); }, []);

  const fetchTeachers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/teachers");
      setTeachers(res.data);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("subject", subject);
    formData.append("degree", degree);
    if (selectedFile) formData.append("image", selectedFile);

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/teachers/${editingId}`, formData);
      } else {
        await axios.post("http://localhost:5000/api/teachers", formData);
      }
      resetForm();
      fetchTeachers();
      alert("Staff data saved!");
    } catch (err) { alert("Error saving staff."); }
    setLoading(false);
  };

  const resetForm = () => {
    setName(""); setSubject(""); setDegree(""); 
    setSelectedFile(null); setEditingId(null);
    if(document.getElementById("fileInput")) document.getElementById("fileInput").value = "";
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this staff member?")) {
      await axios.delete(`http://localhost:5000/api/teachers/${id}`);
      fetchTeachers();
    }
  };

  return (
    <div style={styles.dashboardGrid}>
      <div style={styles.formCard}>
        <h3 style={{ color: 'white' }}>{editingId ? "📝 Edit Staff" : "➕ Add Staff"}</h3>
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>Full Name</label>
          <input style={styles.input} value={name} onChange={(e) => setName(e.target.value)} required />
          <label style={styles.label}>Subject</label>
          <input style={styles.input} value={subject} onChange={(e) => setSubject(e.target.value)} required />
          <label style={styles.label}>Qualifications</label>
          <textarea style={{...styles.input, height: '80px'}} value={degree} onChange={(e) => setDegree(e.target.value)} required />
          <label style={styles.label}>Photo</label>
          <input id="fileInput" type="file" style={styles.input} onChange={(e) => setSelectedFile(e.target.files[0])} />
          <button type="submit" style={styles.submitBtn} disabled={loading}>{loading ? "Saving..." : "Save Staff"}</button>
          {editingId && <button type="button" onClick={resetForm} style={styles.cancelBtn}>Cancel</button>}
        </form>
      </div>
      <div style={styles.listCard}>
        <table style={styles.table}>
          <thead>
            <tr><th style={styles.th}>Name</th><th style={styles.th}>Subject</th><th style={styles.th}>Action</th></tr>
          </thead>
          <tbody>
            {teachers.map(t => (
              <tr key={t.id} style={styles.tr}>
                <td style={styles.td}>{t.name}</td>
                <td style={styles.td}>{t.subject}</td>
                <td style={styles.td}>
                  <button onClick={() => { setEditingId(t.id); setName(t.name); setSubject(t.subject); setDegree(t.degree); }} style={styles.editBtn}>Edit</button>
                  <button onClick={() => handleDelete(t.id)} style={styles.deleteBtn}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ==========================================
// 2. SUBJECT MANAGEMENT COMPONENT
// ==========================================
function SubjectManager() {
  const [subjects, setSubjects] = useState([]);
  const [subName, setSubName] = useState("");
  const [subDesc, setSubDesc] = useState("");
  const [subTeacher, setSubTeacher] = useState("");
  const [subCategory, setSubCategory] = useState("academic");
  const [timetable, setTimetable] = useState([{ grade: "", time: "" }]);
  const [editId, setEditId] = useState(null);

  useEffect(() => { fetchSubjects(); }, []);

  const fetchSubjects = async () => {
    const res = await axios.get("http://localhost:5000/api/subjects");
    setSubjects(res.data);
  };

  const addTimeRow = () => setTimetable([...timetable, { grade: "", time: "" }]);
  const updateTimeRow = (index, field, val) => {
    const updated = [...timetable];
    updated[index][field] = val;
    setTimetable(updated);
  };

  const handleSubjectSubmit = async (e) => {
    e.preventDefault();
    const timeObj = {};
    const gradeArr = [];
    timetable.forEach(row => {
      if(row.grade) { timeObj[row.grade] = row.time; gradeArr.push(row.grade); }
    });

    const data = { name: subName, description: subDesc, teacher: subTeacher, category: subCategory, grades: gradeArr, timetable: timeObj };

    try {
      if (editId) await axios.put(`http://localhost:5000/api/subjects/${editId}`, data);
      else await axios.post("http://localhost:5000/api/subjects", data);
      resetForm(); fetchSubjects();
      alert("Subject Saved!");
    } catch (err) { alert("Error saving subject"); }
  };

  const resetForm = () => {
    setSubName(""); setSubDesc(""); setSubTeacher(""); 
    setTimetable([{ grade: "", time: "" }]); setEditId(null);
  };

  return (
    <div style={styles.dashboardGrid}>
      <div style={styles.formCard}>
        <h3 style={{ color: 'white' }}>{editId ? "📝 Edit Subject" : "➕ Add Subject"}</h3>
        <form onSubmit={handleSubjectSubmit} style={styles.form}>
          <input style={styles.input} placeholder="Subject Name" value={subName} onChange={e => setSubName(e.target.value)} required />
          <textarea style={styles.input} placeholder="Description" value={subDesc} onChange={e => setSubDesc(e.target.value)} />
          <input style={styles.input} placeholder="Teacher Name" value={subTeacher} onChange={e => setSubTeacher(e.target.value)} />
          <select style={styles.input} value={subCategory} onChange={e => setSubCategory(e.target.value)}>
             <option value="academic">Academic</option>
             <option value="scholarship">Scholarship</option>
          </select>
          <p style={{ color: '#64ffda', margin: '10px 0 5px' }}>Timetable (Grades & Times)</p>
          {timetable.map((t, i) => (
            <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '5px' }}>
              <input style={{...styles.input, flex: 1}} placeholder="Grade" value={t.grade} onChange={e => updateTimeRow(i, 'grade', e.target.value)} />
              <input style={{...styles.input, flex: 1}} placeholder="Time" value={t.time} onChange={e => updateTimeRow(i, 'time', e.target.value)} />
            </div>
          ))}
          <button type="button" onClick={addTimeRow} style={styles.secondaryBtn}>+ Add Row</button>
          <button type="submit" style={styles.submitBtn}>Save Subject</button>
          {editId && <button type="button" onClick={resetForm} style={styles.cancelBtn}>Cancel</button>}
        </form>
      </div>
      <div style={styles.listCard}>
          <table style={styles.table}>
            <thead><tr><th style={styles.th}>Subject</th><th style={styles.th}>Teacher</th><th style={styles.th}>Action</th></tr></thead>
            <tbody>
              {subjects.map(s => (
                <tr key={s.id} style={styles.tr}>
                  <td style={styles.td}>{s.name}</td>
                  <td style={styles.td}>{s.teacher}</td>
                  <td style={styles.td}>
                    <button onClick={() => {
                        setEditId(s.id); setSubName(s.name); setSubDesc(s.description); setSubTeacher(s.teacher); setSubCategory(s.category);
                        const rows = Object.entries(s.timetable || {}).map(([grade, time]) => ({ grade, time }));
                        setTimetable(rows.length ? rows : [{ grade: "", time: "" }]);
                    }} style={styles.editBtn}>Edit</button>
                    <button onClick={async () => { if(window.confirm("Delete?")) { await axios.delete(`http://localhost:5000/api/subjects/${s.id}`); fetchSubjects(); } }} style={styles.deleteBtn}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
      </div>
    </div>
  );
}

// ==========================================
// 3. GALLERY MANAGEMENT COMPONENT
// ==========================================
function GalleryManager() {
  const [galleries, setGalleries] = useState([]);
  const [newGal, setNewGal] = useState({ title: "", categoryKey: "", description: "", eventDate: "", icon: "📸" });
  const [selectedGalId, setSelectedGalId] = useState("");
  const [photoData, setPhotoData] = useState({ title: "", description: "", file: null });

  useEffect(() => { fetchGalleries(); }, []);

  const fetchGalleries = async () => {
    const res = await axios.get("http://localhost:5000/api/galleries");
    setGalleries(res.data);
  };

  const handleCreateGallery = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/galleries", newGal);
    fetchGalleries();
    alert("Gallery Category Created!");
    setNewGal({ title: "", categoryKey: "", description: "", eventDate: "", icon: "📸" });
  };

  const handlePhotoUpload = async (e) => {
    e.preventDefault();
    if(!selectedGalId) return alert("Please select a gallery first.");
    const formData = new FormData();
    formData.append("image", photoData.file);
    formData.append("title", photoData.title);
    formData.append("description", photoData.description);
    await axios.post(`http://localhost:5000/api/galleries/${selectedGalId}/photos`, formData);
    fetchGalleries();
    alert("Photo Added!");
    setPhotoData({ title: "", description: "", file: null });
    if(document.getElementById("galFileInput")) document.getElementById("galFileInput").value = "";
  };

  return (
    <div style={styles.dashboardGrid}>
      <div style={styles.formCard}>
        <h3 style={{color: 'white'}}>🖼️ Manage Galleries</h3>
        <form onSubmit={handleCreateGallery} style={styles.form}>
          <input style={styles.input} value={newGal.title} placeholder="Gallery Title" onChange={e => setNewGal({...newGal, title: e.target.value})} required />
          <input style={styles.input} value={newGal.categoryKey} placeholder="Category Key (e.g. trip2024)" onChange={e => setNewGal({...newGal, categoryKey: e.target.value})} required />
          <button type="submit" style={styles.submitBtn}>Create New Category</button>
        </form>
        <hr style={{opacity: 0.1, margin: '20px 0'}} />
        <h3 style={{color: 'white'}}>📤 Upload Photo</h3>
        <form onSubmit={handlePhotoUpload} style={styles.form}>
          <select style={styles.input} onChange={e => setSelectedGalId(e.target.value)} required>
            <option value="">Select Gallery</option>
            {galleries.map(g => <option key={g.id} value={g.id}>{g.title}</option>)}
          </select>
          <input style={styles.input} value={photoData.title} placeholder="Photo Title" onChange={e => setPhotoData({...photoData, title: e.target.value})} />
          <input id="galFileInput" type="file" style={styles.input} onChange={e => setPhotoData({...photoData, file: e.target.files[0]})} required />
          <button type="submit" style={styles.submitBtn}>Add Photo to Gallery</button>
        </form>
      </div>
      <div style={styles.listCard}>
        <h3 style={{padding: '15px', color: '#64ffda'}}>Existing Galleries</h3>
        {galleries.map(g => (
          <div key={g.id} style={{padding: '15px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{color: 'white'}}>{g.title} <small style={{color: '#8892b0'}}>({g.images?.length || 0} photos)</small></span>
            <button onClick={async () => { if(window.confirm("Delete gallery?")) { await axios.delete(`http://localhost:5000/api/galleries/${g.id}`); fetchGalleries(); }}} style={styles.deleteBtn}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- SHARED STYLES ---
const styles = {
  container: { background: '#0a192f', minHeight: '100vh', padding: '40px 20px', fontFamily: 'system-ui' },
  header: { textAlign: 'center', marginBottom: '40px' },
  tabContainer: { display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '20px' },
  tabBtn: { padding: '10px 20px', background: '#172a45', color: 'white', border: '1px solid #64ffda', borderRadius: '5px', cursor: 'pointer' },
  activeTabBtn: { padding: '10px 20px', background: '#64ffda', color: '#0a192f', border: '1px solid #64ffda', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' },
  dashboardGrid: { display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px', maxWidth: '1200px', margin: '0 auto' },
  formCard: { background: '#172a45', padding: '25px', borderRadius: '15px', border: '1px solid rgba(100, 255, 218, 0.1)' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  label: { color: 'rgba(100, 255, 218, 0.8)', fontSize: '0.85rem' },
  input: { padding: '12px', borderRadius: '8px', border: 'none', background: '#0a192f', color: 'white' },
  submitBtn: { padding: '12px', background: '#64ffda', color: '#0a192f', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' },
  secondaryBtn: { padding: '8px', background: 'transparent', color: '#64ffda', border: '1px solid #64ffda', borderRadius: '5px', cursor: 'pointer' },
  cancelBtn: { padding: '10px', background: 'transparent', color: '#ff4d4d', border: '1px solid #ff4d4d', borderRadius: '8px', cursor: 'pointer', marginTop: '5px' },
  listCard: { background: '#172a45', borderRadius: '15px', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '15px', textAlign: 'left', background: 'rgba(100, 255, 218, 0.1)', color: '#64ffda' },
  td: { padding: '15px', color: 'white', borderBottom: '1px solid rgba(255,255,255,0.05)' },
  editBtn: { background: 'transparent', color: '#64ffda', border: 'none', cursor: 'pointer', marginRight: '10px' },
  deleteBtn: { background: 'transparent', color: '#ff4d4d', border: 'none', cursor: 'pointer' }
};