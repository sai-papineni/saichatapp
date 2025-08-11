import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatMessages from '../components/ChatMessages';
import MessageInput from '../components/MessageInput';

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const navigate = useNavigate();

  return (
    <div className="container-fluid mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card h-75" style={{height: '600px'}}>
            <div className="card-header d-flex align-items-center">
              <button className="btn btn-outline-secondary btn-sm me-3" onClick={() => navigate('/home')}>
                ← Back
              </button>
              <div className="d-flex align-items-center">
                <img 
                  src="https://via.placeholder.com/40" 
                  alt="User" 
                  className="rounded-circle me-2"
                  width="40"
                  height="40"
                />
                <div>
                  <h6 className="mb-0">John Doe</h6>
                  <small className="text-muted">Online</small>
                </div>
              </div>
            </div>
            <div className="card-body d-flex flex-column">
              <div className="flex-grow-1 overflow-auto mb-3">
                <ChatMessages messages={messages} />
              </div>
              <MessageInput messages={messages} setMessages={setMessages} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}