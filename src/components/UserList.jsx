export default function UserList({ navigateTo }) {
  const mockUsers = [
    { id: 1, name: 'John Doe', status: 'online', avatar: 'https://via.placeholder.com/40' },
    { id: 2, name: 'Jane Smith', status: 'offline', avatar: 'https://via.placeholder.com/40' },
    { id: 3, name: 'Mike Johnson', status: 'online', avatar: 'https://via.placeholder.com/40' },
    { id: 4, name: 'Sarah Wilson', status: 'away', avatar: 'https://via.placeholder.com/40' }
  ];

  return (
    <div className="list-group">
      {mockUsers.map(user => (
        <button
          key={user.id} 
          className="list-group-item list-group-item-action d-flex align-items-center"
          onClick={() => navigateTo('chat', user.id)}
        >
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="rounded-circle me-3"
            width="40"
            height="40"
          />
          <div className="flex-grow-1 text-start">
            <h6 className="mb-1">{user.name}</h6>
            <small className={`text-${user.status === 'online' ? 'success' : user.status === 'away' ? 'warning' : 'muted'}`}>
              {user.status}
            </small>
          </div>
        </button>
      ))}
    </div>
  );
}