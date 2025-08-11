export default function Login() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h3 className="card-title text-center mb-4">Login</h3>
              <form>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input type="email" className="form-control" id="email" placeholder="Enter email" />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input type="password" className="form-control" id="password" placeholder="Enter password" />
                </div>
                <button type="submit" className="btn btn-primary w-100 mb-3">Login</button>
                <div className="text-center">
                  <a href="/forgot-password" className="text-decoration-none">Forgot Password?</a>
                </div>
                <div className="text-center mt-2">
                  <span>Don't have an account? </span>
                  <a href="/register" className="text-decoration-none">Register here</a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}