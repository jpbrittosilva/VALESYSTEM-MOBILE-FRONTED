import React from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  TouchableOpacity, 
  Alert, 
  StatusBar 
} from 'react-native';
import { AppStyles } from '../styles/appstyles';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { mockHistory } from '../mocks/hystorydata'; 

// Tipagem para evitar erros de 'any'
type HistoryItem = {
  id: string; 
  name: string;
  time: string;
  type: string;
  date: string;
  status: string;
};

export default function AccessHistoryScreen({ navigation }: any) {

  const handleLogout = () => {
    Alert.alert(
      "Sair",
      "Deseja encerrar sua sessão?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Sair", 
          style: "destructive", 
          onPress: () => navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          }) 
        }
      ]
    );
  };

  const renderItem = ({ item }: { item: HistoryItem }) => {
    const isEntrada = item.status.toLowerCase().includes('entrada');
    
    return (
      <View style={styles.historyCard}>
        <View style={[styles.statusIndicator, { backgroundColor: isEntrada ? '#e8fdf0' : '#fff4e5' }]}>
          <Icon 
            name={isEntrada ? "login" : "logout"} 
            size={20} 
            color={isEntrada ? "#1eeb77" : "#FFC107"} 
          />
        </View>

        <View style={{ flex: 1, marginLeft: 12 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={styles.visitorName}>{item.name}</Text>
            <Text style={styles.timeText}>{item.time}</Text>
          </View>
          
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
            <Text style={styles.typeText}>{item.type.toUpperCase()} • {item.date}</Text>
            <Text style={[styles.statusLabel, { color: isEntrada ? '#1eeb77' : '#FF9800' }]}>
              {item.status.toUpperCase()}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={AppStyles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <View style={AppStyles.header}>
        <Text style={AppStyles.title}>Histórico</Text>
        <Text style={AppStyles.subtitle}>REGISTROS DE ACESSOS RECENTES</Text>
      </View>

      <View style={AppStyles.body}>
        <FlatList
          data={mockHistory}
          keyExtractor={(item) => item.id} 
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Icon name="event-note" size={16} color="rgba(255,255,255,0.5)" />
              <Text style={styles.listHeaderTitle}>ÚLTIMOS REGISTROS</Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Icon name="history-toggle-off" size={50} color="rgba(255,255,255,0.2)" />
              <Text style={styles.emptyText}>Nenhum registro encontrado.</Text>
            </View>
          }
        />

        <View style={AppStyles.footer}>
          <TouchableOpacity
            style={AppStyles.navButton}
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-back" size={22} color="#fff" />
            <Text style={AppStyles.navButtonText}>Voltar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={AppStyles.logoffButton}
            activeOpacity={0.7}
            onPress={handleLogout}
          >
            <Icon name="logout" size={22} color="#fff" />
            <Text style={AppStyles.logoffText}>Sair</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 120,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    marginLeft: 10,
  },
  listHeaderTitle: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 11,
    fontWeight: 'bold',
    marginLeft: 8,
    letterSpacing: 1.5,
  },
  historyCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
  },
  statusIndicator: {
    width: 45,
    height: 45,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  visitorName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#004d7a',
  },
  timeText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '600',
  },
  typeText: {
    fontSize: 11,
    color: '#999',
    fontWeight: '600',
  },
  statusLabel: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    color: 'rgba(255,255,255,0.4)',
    marginTop: 10,
    fontSize: 14,
    fontWeight: '500',
  }
});