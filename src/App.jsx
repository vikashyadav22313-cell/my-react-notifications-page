import "./App.css";
import Api from "./Api.json";
import { useState, useEffect } from "react";

const App = () => {
  const [data, setData] = useState([]);
  const [activeNameId, setActiveNameId] = useState(null);
  const [activePostId, setActivePostId] = useState(null);
  const [activeGroupId, setActiveGroupId] = useState(null);

  // ✅ Initial API data load
  useEffect(() => {
    setData(Api);
  }, []);

  // ✅ Unread notification count
  const unreadCount = data.filter((item) => item.unread).length;

  // ✅ Mark all as read
  const handleMarkAllRead = () => {
    const updatedData = data.map((item) =>
      item.unread ? { ...item, unread: false } : item
    );
    setData(updatedData);
  };

  // ✅ Toggle functions
  const handleNameClick = (id) => {
    setActiveNameId((prev) => (prev === id ? null : id));
  };

  const handlePostClick = (id) => {
    setActivePostId((prev) => (prev === id ? null : id));
  };

  const handleGroupClick = (id) => {
    setActiveGroupId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="container">
      <header>
        <div className="heading">
          <h1>Notifications</h1>
          <span className="notify-no">{unreadCount}</span>
        </div>
        <button onClick={handleMarkAllRead}>Mark all as read</button>
      </header>
      <main>
        <ul className="notify-list">
          {data.map((curItem) => (
            <li key={curItem.id} className={curItem.unread ? `active` : ""}>
              <div className="message-container">
                <div className="cover-info">
                  <div className="avatar">
                    <img
                      src={curItem.avatar}
                      style={{ width: "3rem", height: "3rem" }}
                      alt={curItem.name}
                      className="user-profile"
                    />
                  </div>
                  <div className="chat-details">
                    <div className="logo-react">
                      <div>
                        <h4
                          onClick={() => handleNameClick(curItem.id)}
                          className={
                            activeNameId === curItem.id ? "highlight" : "cursor"
                          }
                        >
                          {curItem.name}
                        </h4>
                        <p className="time-desktop">{curItem.time}</p>
                      </div>
                      <p>{curItem.message}</p>

                      {curItem?.post && (
                        <p
                          onClick={() => handlePostClick(curItem.id)}
                          className={
                            activePostId === curItem.id ? "highlight" : "cursor"
                          }
                        >
                          {curItem?.post}
                        </p>
                      )}

                      {curItem?.group && (
                        <p
                          onClick={() => handleGroupClick(curItem.id)}
                          className={
                            activeGroupId === curItem.id
                              ? "highlight"
                              : "cursor"
                          }
                        >
                          {curItem?.group}
                        </p>
                      )}

                      <div className={curItem.unread ? `dot` : ""}></div>
                    </div>

                    <p className="time-mobile">{curItem.time}</p>

                    {curItem?.image && (
                      <img
                        src={curItem?.image}
                        style={{ width: "3rem", height: "3rem" }}
                        alt="chess"
                        className="chess"
                      />
                    )}

                    {curItem?.private_message && (
                      <div className="private">
                        <p>{curItem?.private_message}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </section>
  );
};

export default App;
