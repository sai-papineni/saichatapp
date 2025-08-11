export default function MessageBubble({ message }) {
  const isMe = message.sender === 'me';
  
  return (
    <div className={`d-flex ${isMe ? 'justify-content-end' : 'justify-content-start'} mb-3`}>
      <div className={`${isMe ? 'text-end' : 'text-start'}`} style={{maxWidth: '75%'}}>
        <div 
          className={`p-3 rounded ${isMe ? 'bg-primary text-white' : 'bg-light'}`}
          style={{display: 'inline-block'}}
        >
          {message.text}
        </div>
        <small className="text-muted d-block mt-1">{message.time}</small>
      </div>
    </div>
  );
}