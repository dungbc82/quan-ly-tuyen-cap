
import React, { useEffect, useState } from 'react';
import { supabase } from './supabase';

export default function App() {
  const [session, setSession] = useState(null);
  const [cables, setCables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session);
      });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) loadCables();
  }, [session]);

  async function loadCables() {
    setLoading(true);
    const { data, error } = await supabase
      .from('cables')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) setError(error.message);
    else setCables(data || []);

    setLoading(false);
  }

  async function login(e) {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) setError(error.message);
  }

  async function addCable(e) {
    e.preventDefault();
    setError('');

    const { error } = await supabase
      .from('cables')
      .insert([{ name, location }]);

    if (error) setError(error.message);
    else {
      setName('');
      setLocation('');
      loadCables();
    }
  }

  async function logout() {
    await supabase.auth.signOut();
  }

  if (loading && !session) return <p>Đang tải...</p>;

  if (!session) {
    return (
      <main className="panel">
        <h1>QUẢN LÝ TUYẾN CÁP</h1>
        <h2>Đăng nhập</h2>
        <form onSubmit={login}>
          <label>Email</label>
          <input name="email" type="email" required />
          <label>Mật khẩu</label>
          <input name="password" type="password" required />
          <button type="submit">Đăng nhập</button>
        </form>
        {error && <p>{error}</p>}
      </main>
    );
  }

  return (
    <div className="app">
      <header>
        <h1>QUẢN LÝ TUYẾN CÁP</h1>
        <p>{session.user.email}</p>
        <button onClick={logout}>Đăng xuất</button>
      </header>

      <main>
        <section className="panel">
          <h2>Thêm tuyến cáp</h2>
          <form onSubmit={addCable}>
            <label>Tên tuyến cáp</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
            <label>Vị trí</label>
            <input
              value={location}
              onChange={e => setLocation(e.target.value)}
            />
            <button type="submit">Lưu tuyến cáp</button>
          </form>
        </section>

        <section className="panel">
          <h2>Danh sách tuyến cáp ({cables.length})</h2>
          {loading ? <p>Đang tải dữ liệu...</p> :
            cables.map(cable => (
              <div className="cable" key={cable.id}>
                <strong>{cable.name}</strong>
                <p>{cable.location}</p>
              </div>
            ))}
          {error && <p>{error}</p>}
        </section>
      </main>
    </div>
  );
}

