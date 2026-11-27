import { useEffect, useState } from "react";
import type { UserDetailsData, SelectedUserInfo } from "../../types";
import "./Details.css";

interface DetailsProps {
  info: SelectedUserInfo | null;
}

export function Details({ info }: DetailsProps) {
  const [userData, setUserData] = useState<UserDetailsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!info) {
      setUserData(null);
      return;
    }

    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      setUserData(null);
      try {
        const response = await fetch(
          `https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/${info.id}.json`,
        );
        if (!response.ok)
          throw new Error("Ошибка загрузки деталей пользователя");
        const data: UserDetailsData = await response.json();
        setUserData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Неизвестная ошибка");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [info]);

  if (!info)
    return <div className="details-empty">Выберите пользователя из списка</div>;

  if (loading) return <div className="loading">Загрузка деталей...</div>;
  if (error) return <div className="error">Ошибка: {error}</div>;
  if (!userData) return null;

  return (
    <div className="user-details-card">
      <img src={userData.avatar} alt={userData.name} className="user-avatar" />
      <h2 className="user-name">{userData.name}</h2>
      <div className="user-info-list">
        <div className="info-row">City: {userData.details.city}</div>
        <div className="info-row">Company: {userData.details.company}</div>
        <div className="info-row">Position: {userData.details.position}</div>
      </div>
    </div>
  );
}
