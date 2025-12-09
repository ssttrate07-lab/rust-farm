import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function SteamLoginButton() {
  function handleLogin() {
    window.location.href = '/auth/steam';
  }
  return (
    <button onClick={handleLogin} className="bg-orange-500 hover:bg-orange-600 text-black font-semibold py-2 px-4 rounded-2xl shadow-lg">
      Войти через Steam
    </button>
  );
}

function ServerBadge({ server }){
  if(!server) return <span className="text-gray-400">Сервер: неизвестен</span>;
  return (
    <div className="bg-gray-800 border border-gray-700 px-3 py-2 rounded-lg inline-flex items-center gap-3">
      <div className="text-sm text-gray-300">{server.name}</div>
      <div className="text-xs text-gray-500">id: {server.server_id}</div>
    </div>
  );
}

function ClanCard({ clan, onJoin }){
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
      <h3 className="text-xl font-semibold">{clan.name} <span className="text-sm text-gray-400">[{clan.tag}]</span></h3>
      <p className="text-sm text-gray-300 mt-2">Лидер: {clan.leader_name}</p>
      <div className="mt-4">
        <button onClick={() => onJoin(clan.id)} className="bg-green-600 px-4 py-2 rounded-2xl">Присоединиться</button>
      </div>
    </div>
  );
}

function ClanPanel({user, onJoined}){
  const [clans, setClans] = useState([]);
  useEffect(()=>{
    setClans([
      {id: 'c1', name: 'Iron Wolves', tag: 'IW', leader_name: 'Ox'},
      {id: 'c2', name: 'Rust Reapers', tag: 'RR', leader_name: 'Kira'}
    ]);
  },[]);

  async function joinClan(clanId){
    await fetch('/api/clan/join', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({clan_id: clanId})});
    onJoined && onJoined(clanId);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Присоединиться к клану</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {clans.map(c => <ClanCard key={c.id} clan={c} onJoin={joinClan} />)}
      </div>
    </div>
  );
}

function FarmChart({data}){
  if(!data || data.length===0) return <div className="text-gray-400">Нет данных для отображения</div>;
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="wood" stroke="#8884d8" strokeWidth={2} />
        <Line type="monotone" dataKey="stone" stroke="#82ca9d" strokeWidth={2} />
        <Line type="monotone" dataKey="metal" stroke="#ff7300" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
}

function FarmDashboard({clanId}){
  const [data, setData] = useState([]);

  useEffect(()=>{
    const now = Date.now();
    const sample = Array.from({length:12}).map((_,i)=>({
      time: new Date(now - (11-i)*3600*1000).toLocaleTimeString(),
      wood: Math.floor(Math.random()*500 + i*20),
      stone: Math.floor(Math.random()*300 + i*15),
      metal: Math.floor(Math.random()*100 + i*5),
    }));
    setData(sample);
  },[clanId]);

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
      <h2 className="text-2xl font-bold mb-4">Отчёт фарма</h2>
      <FarmChart data={data} />
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-800 p-4 rounded-lg">Всего дерево: {data.reduce((s,x)=>s+(x.wood||0),0)}</div>
        <div className="bg-gray-800 p-4 rounded-lg">Всего камень: {data.reduce((s,x)=>s+(x.stone||0),0)}</div>
        <div className="bg-gray-800 p-4 rounded-lg">Всего металл: {data.reduce((s,x)=>s+(x.metal||0),0)}</div>
      </div>
    </div>
  );
}

function Profile({user}){
  if(!user) return null;
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4 flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-gray-600 flex items-center justify-center">{user.name?.charAt(0)?.toUpperCase()}</div>
      <div>
        <div className="font-semibold">{user.name}</div>
        <div className="text-xs text-gray-400">SteamID: {user.steamid}</div>
      </div>
    </div>
  );
}

export default function App(){
  const [user, setUser] = useState(null);
  const [server, setServer] = useState(null);
  const [clanId, setClanId] = useState(null);

  useEffect(()=>{
    fetch('/api/me').then(r=>r.ok? r.json(): null).then(j=>{ if(j) setUser(j); }).catch(()=>{});
    const iv = setInterval(async ()=>{
      try{
        const r = await fetch('/api/player/server');
        if(r.ok){
          const js = await r.json();
          setServer(js);
        }
      }catch(e){}
    }, 5000);
    return ()=>clearInterval(iv);
  },[]);

  function handleJoined(id){ setClanId(id); }

  return (
    <div className="min-h-screen text-white p-6">
      <header className="max-w-6xl mx-auto flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">Rust Clan Farm Tracker</h1>
          <p className="text-gray-400 mt-1">Автоматический сбор и отчёты фарма для вашего клана</p>
        </div>
        <div className="flex items-center gap-4">
          <ServerBadge server={server} />
          {user ? <Profile user={user} /> : <SteamLoginButton />}
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-xl font-semibold">Клан</h2>
            <p className="text-gray-400 mt-2">Управление, присоединение и приглашения.</p>
            <ClanPanel user={user} onJoined={handleJoined} />
          </motion.div>

          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:0.1}} className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
            <h3 className="font-semibold">Мои задачи</h3>
            <ul className="mt-3 text-sm text-gray-400 list-disc ml-5">
              <li>Подключить Steam OAuth на бекенде</li>
              <li>Интегрировать источник данных фарма (плагин / клиент)</li>
              <li>Настроить базу данных и CRON-агрегатор</li>
            </ul>
          </motion.div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:0.2}}>
            <FarmDashboard clanId={clanId} />
          </motion.div>

          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:0.3}} className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
            <h3 className="text-xl font-semibold">История добычи (по игрокам)</h3>
            <div className="text-gray-400">Таблица с разбивкой по игрокам, времени и ресурсам. (реализация бэкенда возвращает данные в /api/clan/{id}/report)</div>
          </motion.div>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto mt-12 text-gray-500 text-sm">© 2025 Rust Clan Farm Tracker — создано ssttrate</footer>
    </div>
  );
}
