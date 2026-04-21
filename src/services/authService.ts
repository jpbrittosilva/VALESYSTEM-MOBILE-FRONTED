import api from './api';

export const authService = {
  login: async (email: string, senha: string) => {
    return api.post('/login', { email, senha });
  },

  register: async (dadosUsuario: object) => {
    return api.post('/register', dadosUsuario);
  },
};

export const alarmService = {
  // Rota que enviará o comando para o terminal do seu VS Code
  activate: async (partitionId: number, partitionName: string, action: string) => {
    return api.post('/alarm/activate', { 
      partitionId, 
      partitionName, 
      action 
    });
  }
};