
import React, { useState } from 'react';

export default function App() {
  const [cables, setCables] = useState([]);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');

  function addCable(e) {
    e.preventDefault();
    if (!name.trim()) return;

    setCables([
      ...cables,
      {
        id: Date.now(),
        name,
        location
      }
    ]);

    setName('');
    setLocation('');
  }

  return (
    <div className="app">
      <header>
        <h1>QUẢN LÝ TUYẾN CÁP</h1>
        <p>Hệ thống quản lý dữ liệu tuyến cáp tập trung</p>
      </header>

      <main>
        <section className="panel">
          <h2>Thêm tuyến cáp</h2>

          <form onSubmit={addCable}>
            <label>Tên tuyến cáp</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Nhập tên tuyến cáp"
              required
            />

            <label>Vị trí tuyến cáp</label>
            <input
              value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="Nhập vị trí"
            />

            <button type="submit">Thêm tuyến cáp</button>
          </form>
        </section>

        <section className="panel">
          <h2>Danh sách tuyến cáp ({cables.length})</h2>

          {cables.length === 0 ? (
            <p>Chưa có dữ liệu tuyến cáp.</p>
          ) : (
            cables.map(cable => (
              <div className="cable" key={cable.id}>
                <strong>{cable.name}</strong>
                <p>{cable.location}</p>
              </div>
            ))
          )}
        </section>
      </main>

      <footer>Hệ thống quản lý tuyến cáp</footer>
    </div>
  );
}
