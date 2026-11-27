import { useState } from "react";
import { List } from "./components/List/List";
import { Details } from "./components/Details/Details";
import type { SelectedUserInfo } from "./types";
import "./App.css";

function App() {
  const [selectedUser, setSelectedUser] = useState<SelectedUserInfo | null>(
    null,
  );

  const handleSelectUser = (user: SelectedUserInfo) => {
    if (selectedUser?.id === user.id) return;
    setSelectedUser(user);
  };

  return (
    <div className="app-container">
      <div className="list-column">
        <List onSelectUser={handleSelectUser} selectedId={selectedUser?.id} />
      </div>
      <div className="details-column">
        <Details info={selectedUser} />
      </div>
    </div>
  );
}

export default App;
