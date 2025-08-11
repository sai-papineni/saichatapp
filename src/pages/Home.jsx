import UserList from '../components/UserList';
import RecentChatList from '../components/RecentChatList';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  function navigateTo(page, chatId) {
    if (page === 'chat') {
      navigate(`/chat/${chatId}`);
    }
  }

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5>All Registered Users</h5>
            </div>
            <div className="card-body">
              <UserList navigateTo={navigateTo} />
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5>Recent Chats</h5>
            </div>
            <div className="card-body">
              <RecentChatList navigateTo={navigateTo} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}