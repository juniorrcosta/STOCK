
const AuthApi = {
  async login(username, password){
    const data = await Http.request(CONFIG.AUTH_BASE, '/auth/token', {method:'POST', body:{username,password}, auth:false});
    localStorage.setItem('auth', JSON.stringify(data));
    localStorage.setItem('auth_user', JSON.stringify({username}));
    return data;
  },
  logout(){ localStorage.removeItem('auth'); localStorage.removeItem('auth_user'); location.hash = '#/login'; }
};
