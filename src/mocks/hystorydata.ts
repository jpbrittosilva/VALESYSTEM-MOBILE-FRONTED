// Dica: Se estiver usando TypeScript, você pode exportar a interface aqui também
export interface HistoryItem {
  id: string;
  name: string;
  time: string;
  date: string;
  type: string;
  status: string;
}

export const mockHistory: HistoryItem[] = [
  { 
    id: '1', 
    name: 'João Silva', 
    time: '10:30', 
    date: '25/10/2026', 
    type: 'Visitante', 
    status: 'Entrada Liberada' 
  },
  { 
    id: '2', 
    name: 'Maria Souza', 
    time: '09:15', 
    date: '25/10/2026', 
    type: 'Prestador', 
    status: 'Entrada Liberada' 
  },
  { 
    id: '3', 
    name: 'Marcos Antônio', 
    time: '18:00', 
    date: '24/10/2026', 
    type: 'Visitante', 
    status: 'Saída Registrada' 
  },
  { 
    id: '4', 
    name: 'Ana Maria (Mãe)', 
    time: '14:20', 
    date: '24/10/2026', 
    type: 'Familiar', 
    status: 'Entrada Liberada' 
  },
  { 
    id: '5', 
    name: 'Carlos Edifício', 
    time: '08:00', 
    date: '23/10/2026', 
    type: 'Manutenção', 
    status: 'Saída Registrada' 
  },
  { 
    id: '6', 
    name: 'Diarista Maria', 
    time: '17:45', 
    date: '23/10/2026', 
    type: 'Prestador', 
    status: 'Saída Registrada' 
  }
];