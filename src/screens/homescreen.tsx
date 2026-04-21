import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  StatusBar, 
  Alert 
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function HomeScreen({ navigation }: any) {

  // Função para Logoff com Reset de Pilha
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

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Topo informativo */}
      <View style={styles.header}>
        <Text style={styles.title}>AutoCommand</Text>
        <Text style={styles.subtitle}>SECURITY & AUTOMATION</Text>
      </View>

      {/* Área de controle (Fundo Azul Curvado) */}
      <View style={styles.body}>
        
        <View style={styles.centerContent}>
          <View style={styles.grid}>
            
            {/* 1. Controle de Acesso - O Histórico estará dentro desta tela */}
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('ControleAcesso')}
            >
              <View style={styles.iconCircle}>
                <Icon name="vpn-key" size={35} color="#004d7a" />
              </View>
              <Text style={styles.cardText}>Controle de{"\n"}Acesso</Text>
            </TouchableOpacity>

            {/* 2. Câmeras */}
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Cameras')}
            >
              <View style={styles.iconCircle}>
                <Icon name="videocam" size={35} color="#004d7a" />
              </View>
              <Text style={styles.cardText}>Câmeras</Text>
            </TouchableOpacity>

            {/* 3. Alarme */}
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Alarme')}
            >
              <View style={styles.iconCircle}>
                <Icon name="security" size={35} color="#004d7a" />
              </View>
              <Text style={styles.cardText}>Alarme</Text>
            </TouchableOpacity>

          </View>
        </View>

        {/* Rodapé Logoff */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.logoffButton}
            activeOpacity={0.7}
            onPress={handleLogout}
          >
            <Icon name="logout" size={20} color="#fff" style={styles.logoffIcon} />
            <Text style={styles.logoffText}>SAIR DO SISTEMA</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#004d7a',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 12,
    color: '#1eeb77',
    fontWeight: 'bold',
    letterSpacing: 3,
    marginTop: -2,
  },
  body: {
    flex: 1,
    backgroundColor: '#004d7a',
    borderTopLeftRadius: 60, 
    borderTopRightRadius: 60,
    alignItems: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  card: {
    width: 145,
    height: 150,
    backgroundColor: '#fff',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  iconCircle: {
    width: 60,
    height: 60,
    backgroundColor: '#f0f4f7',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#004d7a',
    textAlign: 'center',
    lineHeight: 18,
  },
  footer: {
    paddingBottom: 40,
    width: '100%',
    alignItems: 'center',
  },
  logoffButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff4444',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 20,
    elevation: 4,
  },
  logoffIcon: {
    marginRight: 10,
  },
  logoffText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});