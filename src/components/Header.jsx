export default function Header({ navigateTo }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
        <button 
          className="navbar-brand btn btn-link text-white text-decoration-none p-0"
          onClick={() => navigateTo('home')}
        >
          ChatApp
        </button>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <button 
                className="nav-link btn btn-link text-white text-decoration-none"
                onClick={() => navigateTo('home')}
              >
                Home
              </button>
            </li>
            <li className="nav-item dropdown">
              <button 
                className="nav-link dropdown-toggle btn btn-link text-white text-decoration-none" 
                data-bs-toggle="dropdown"
              >
                Profile
              </button>
              <ul className="dropdown-menu">
                <li><button className="dropdown-item btn btn-link">Settings</button></li>
                <li><button className="dropdown-item btn btn-link" onClick={() => navigateTo('login')}>Logout</button></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}