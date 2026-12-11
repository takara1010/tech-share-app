import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { useAuth } from "../contexts/AuthContext";

export default function Article() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/articles/${id}`)
      .then((res) => res.json())
      .then((data) => setArticle(data))
      .catch((err) => console.error("記事詳細の取得に失敗しました:", err));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("本当にこの記事を削除しますか？")) return;

    await fetch(`${import.meta.env.VITE_API_URL}/articles/${id}`, {
      method: "DELETE",
    });
    navigate("/");
  };

  if (!article) return <div>読み込み中...</div>;

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">{article.title}</h1>
          <div className="text-sm text-gray-500 flex gap-4">
            <span>投稿者: {article.author}</span>
            <span>投稿日: {article.createdAt}</span>
          </div>
        </div>

        {user && user.name === article.author && (
          <div className="flex gap-2">
            <Link
              to={`/edit/${article.id}`}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md text-sm hover:bg-gray-200"
            >
              編集
            </Link>
            <button
              onClick={handleDelete}
              className="bg-red-50 text-red-600 px-4 py-2 rounded-md text-sm hover:bg-red-100"
            >
              削除
            </button>
          </div>
        )}
      </div>

      <div className="prose max-w-none border-t pt-6">
        <ReactMarkdown>{article.content}</ReactMarkdown>
      </div>
    </div>
  );
}
