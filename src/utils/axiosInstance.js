const axiosInstance = {
  baseURL: 'http://localhost:5000/api',
  get: (url) => console.log(`GET ${url}`),
  post: (url, data) => console.log(`POST ${url}`, data),
  put: (url, data) => console.log(`PUT ${url}`, data),
  delete: (url) => console.log(`DELETE ${url}`)
};
