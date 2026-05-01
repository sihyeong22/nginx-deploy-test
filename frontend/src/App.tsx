import { useEffect, useState } from 'react'
import ContentList from './ContentList'
import ContentForm from './ContentForm'

function App() {
  const [message, setMessage] = useState<string>("로딩 중...");
  const [refreshKey, setRefreshKey] = useState(0);

  // 데이터 추가 후 목록을 새로고침하기 위한 트리거
  const handleRefresh = () => setRefreshKey(prev => prev + 1);

  useEffect(() => {
    fetch("/api/hello")
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(() => setMessage("Fail to connect"));
  }, []);

  return (
    <main className="flex flex-col items-center justify-start min-h-screen pt-16 bg-gray-50">
      <h1 className="text-3xl font-bold text-blue-600">My Rails API Blog</h1>
      <p className="text-sm text-gray-500 mt-2">Server Status: {message}</p>

      <div className="mt-8 w-full flex flex-col items-center gap-6">
        <ContentForm onCreated={handleRefresh} />
        <ContentList key={refreshKey} /> 
      </div>
    </main>
  );
}

export default App