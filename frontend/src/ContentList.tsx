import { useEffect, useState } from 'react'

interface Content {
  id: number;
  title: string;
  description: string;
}

export default function ContentList() {
  const [contents, setContents] = useState<Content[]>([]);

  const fetchContents = async () => {
    try {
      const response = await fetch("/api/contents");
      if (response.ok) {
        const data = await response.json();
        setContents(data);
      }
    } catch (error) {
      console.error("목록 로드 실패:", error);
    }
  };

  useEffect(() => { fetchContents(); }, []);

  return (
    <div className="w-full max-w-md mt-8">
      <h2 className="text-xl font-semibold mb-4">콘텐츠 목록</h2>
      <ul className="space-y-2">
        {contents.map((item) => (
          <li key={item.id} className="p-3 border rounded shadow-sm">
            <strong className="block text-lg">{item.title}</strong>
            <p className="text-gray-600">{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}