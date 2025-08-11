export default function RecentChatList({ navigateTo }) {
  const recentChats = [
    { id: 1, name: 'John Doe', lastMessage: 'Hey, how are you?', time: '2 min ago', unread: 2 },
    { id: 2, name: 'Jane Smith', lastMessage: 'Thanks for the help!', time: '1 hour ago', unread: 0 },
    { id: 3, name: 'Mike Johnson', lastMessage: 'See you tomorrow', time: '3 hours ago', unread: 1 }
  ];

  return (
    <div className="list-group">
      {recentChats.map(chat => (
        <button
          key={chat.id} 
          className="list-group-item list-group-item-action"
          onClick={() => navigateTo('chat', chat.id)}
        >
          <div className="d-flex justify-content-between align-items-center">
            <div className="flex-grow-1 text-start">
              <h6 className="mb-1">{chat.name}</h6>
              <p className="mb-1 text-muted">{chat.lastMessage}</p>
              <small className="text-muted">{chat.time}</small>
            </div>
            {chat.unread > 0 && (
              <span className="badge bg-primary rounded-pill">{chat.unread}</span>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}