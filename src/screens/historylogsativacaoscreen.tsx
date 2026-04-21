import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const mockLogs = [
  { id: '1', type: 'ARMADO', user: 'Admin', date: '05/04/2026', time: '22:15' },
  { id: '2', type: 'DESARMADO', user: 'Morador 02', date: '05/04/2026', time: '18:30' },
  { id: '3', type: 'ALERTA', user: 'Sensor Porta', date: '04/04/2026', time: '02:00' },
  { id: '4', type: 'ARMADO', user: 'App Mobile', date: '03/04/2026', time: '23:00' },
];

export default function HistoryLogsAtivacaoScreen({ navigation }: any) {
  
  const renderItem = ({ item }: any) => {
    // Definindo cores baseadas no tipo de evento
    const getEventColor = () => {
      if (item.type === 'ARMADO') return '#1eeb77';
      if (item.type === 'ALERTA') return '#ff4444';
      return '#004d7a'; // Para desarmado ou outros
    };

    return (
      <View style={styles.logCard}>
        <View style={[styles.iconCircle, { backgroundColor: `${getEventColor()}15` }]}>
          <Icon 
            name={item.type === 'ALERTA' ? "report-problem" : item.type === 'ARMADO' ? "lock" : "lock-open"} 
            size={24} 
            color={getEventColor()} 
          />
        </View>
        
        <View style={{ flex: 1, marginLeft: 15 }}>
          <Text style={styles.logTitle}>{item.type}</Text>
          <Text style={styles.logUser}>Por: {item.user}</Text>
          <Text style={styles.logSub}>{item.date} às {item.time}</Text>
        </View>
        
        <Icon name="chevron-right" size={20} color="#ccc" />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Topo Branco Padrão */}
      <View style={styles.header}>
        <Text style={styles.title}>Histórico</Text>
        <Text style={styles.subtitle}>Logs de Ativação e Eventos</Text>
      </View>

      {/* Área Azul Curvada */}
      <View style={styles.body}>
        <FlatList
          data={mockLogs}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={<View style={{ height: 20 }} />} // Respiro no topo da lista
        />

        {/* Rodapé Ghost Style */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-back" size={20} color="#fff" style={{ marginRight: 10 }} />
            <Text style={styles.backButtonText}>VOLTAR</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  header: { 
    alignItems: 'center', 
    paddingTop: 50, 
    paddingBottom: 20 
  },
  title: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: '#004d7a' 
  },
  subtitle: { 
    fontSize: 12, 
    color: '#1eeb77', 
    fontWeight: 'bold', 
    marginTop: -2 
  },
  body: {
    flex: 1,
    backgroundColor: '#004d7a',
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100, // Espaço para não cobrir o botão voltar
  },
  logCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 20,
    marginBottom: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logTitle: { 
    color: '#004d7a', 
    fontWeight: 'bold', 
    fontSize: 15 
  },
  logUser: {
    color: '#666',
    fontSize: 13,
    marginTop: 1,
  },
  logSub: { 
    color: '#999', 
    fontSize: 11,
    marginTop: 2
  },
  footer: { 
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingBottom: 40, 
    alignItems: 'center',
    backgroundColor: 'transparent'
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  backButtonText: { 
    color: '#fff', 
    fontSize: 14, 
    fontWeight: 'bold' 
  },
});