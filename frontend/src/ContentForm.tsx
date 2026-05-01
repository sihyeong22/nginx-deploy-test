import { useState } from 'react'

export default function ContentForm({ onCreated }: { onCreated: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/contents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: { title, description } // Rails의 Strong Parameters 구조
        }),
      });

      if (response.ok) {
        setTitle("");
        setDescription("");
        onCreated(); // 성공 시 목록 새로고침을 위한 콜백
        alert("저장 성공!");
      } else {
        const errorData = await response.json();
        console.error("에러 발생:", errorData);
        alert("저장 실패 (422 등)");
      }
    } catch (error) {
      console.error("네트워크 에러:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md p-4 border rounded bg-white shadow">
      <div className="mb-4">
        <input
          className="w-full p-2 border rounded"
          placeholder="제목"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <textarea
          className="w-full p-2 border rounded"
          placeholder="내용"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
        콘텐츠 추가
      </button>
    </form>
  );
}