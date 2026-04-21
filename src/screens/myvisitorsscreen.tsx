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

// Mock de dados (Em um app real, isso viria de uma API/Banco de dados)
const mockVisitors = [
  { id: '1', name: 'Ana Maria (Mãe)', type: 'Familiar', icon: 'family-restroom', color: '#e8fdf0' },
  { id: '2', name: 'Carlos Edifício', type: 'Manutenção', icon: 'engineering', color: '#e6eff5' },
  { id: '3', name: 'Marcos Oliveira', type: 'Amigo', icon: 'person', color: '#f2f2f2' },
  { id: '4', name: 'Diarista Maria', type: 'Prestador', icon: 'cleaning-services', color: '#fbe6eb' },
];

export default function MyVisitorsScreen({ navigation }: any) {

  // Função de Logout Padrão
  const handleLogout = () => {
    Alert.alert(
      "Sair",
      "Deseja realmente encerrar a sessão?",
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

  const renderItem = ({ item }: any) => (
    <TouchableOpacity 
      style={styles.visitorCard}
      activeOpacity={0.9}
      onPress={() => Alert.alert('Detalhes', `Abrindo perfil de ${item.name}`)}
    >
      <View style={[styles.iconCircle, { backgroundColor: item.color }]}>
        <Icon name={item.icon || "person"} size={28} color="#004d7a" />
      </View>
      
      <View style={{ flex: 1, marginLeft: 15 }}>
        <Text style={styles.visitorName}>{item.name}</Text>
        <Text style={styles.visitorType}>{item.type.toUpperCase()}</Text>
      </View>

      <TouchableOpacity 
        activeOpacity={0.7}
        onPress={() => Alert.alert('Envio Rápido', `O QR Code de acesso foi enviado para ${item.name}`)}
        style={styles.quickAction}
      >
        <Icon name="send" size={20} color="#1eeb77" />
        <Text style={styles.quickActionText}>ENVIAR</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={AppStyles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Topo Padronizado */}
      <View style={AppStyles.header}>
        <Text style={AppStyles.title}>Meus Visitantes</Text>
        <Text style={AppStyles.subtitle}>GESTÃO DE ACESSOS FREQUENTES</Text>
      </View>

      {/* Área Azul Curvada */}
      <View style={AppStyles.body}>
        <FlatList
          data={mockVisitors}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Icon name="stars" size={16} color="rgba(255,255,255,0.5)" />
              <Text style={styles.listHeaderTitle}>CONTATOS FREQUENTES</Text>
            </View>
          }
        />

        {/* Rodapé Funcional (Fixed via AppStyles) */}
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
    paddingBottom: 120, // Garante que o último item não fique sob o rodapé
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    marginLeft: 10,
  },
  listHeaderTitle: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 6,
    letterSpacing: 1,
  },
  visitorCard: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },
  iconCircle: {
    width: 58,
    height: 58,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  visitorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004d7a',
  },
  visitorType: {
    fontSize: 10,
    color: '#999',
    fontWeight: '700',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  quickAction: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 15,
    borderLeftWidth: 1,
    borderLeftColor: '#f0f0f0',
    minWidth: 70,
  },
  quickActionText: {
    fontSize: 10,
    color: '#1eeb77',
    fontWeight: '900',
    marginTop: 4,
  }
});