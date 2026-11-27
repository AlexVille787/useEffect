import { useEffect, useState } from "react";
import type { UserListItem, SelectedUserInfo } from "../../types";
import "./List.css";

const USERS_URL =
  "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json";

interface ListProps {
  onSelectUser: (user: SelectedUserInfo) => void;
  selectedId?: string;
}

export function List({ onSelectUser, selectedId }: ListProps) {
  const [users, setUsers] = useState<UserListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(USERS_URL);
        if (!response.ok) throw new Error("Ошибка загрузки списка");
        const data: UserListItem[] = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Неизвестная ошибка");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <div className="loading">Загрузка списка...</div>;
  if (error) return <div className="error">Ошибка: {error}</div>;

  return (
    <ul className="user-list">
      {users.map((user) => (
        <li
          key={user.id}
          className={`user-item ${selectedId === user.id ? "active" : ""}`}
          onClick={() => onSelectUser({ id: user.id, name: user.name })}
        >
          {user.name}
        </li>
      ))}
    </ul>
  );
}
