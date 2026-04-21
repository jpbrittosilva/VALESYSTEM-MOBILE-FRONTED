import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Switch, 
  ScrollView, 
  Alert, 
  StatusBar, 
  Linking,
  ActivityIndicator // Adicionado para feedback visual
} from 'react-native';
import { AppStyles } from '../styles/appstyles';
import Icon from 'react-native-vector-icons/MaterialIcons';
import api from '../services/api'; // Certifique-se que o caminho está correto

// 1. DEFINIÇÃO DE TIPOS
interface Partition {
  id: number;
  name: string;
  armed: boolean;
}

export default function AlarmeScreen({ navigation }: any) {
  // 2. ESTADOS
  const [partitions, setPartitions] = useState<Partition[]>([
    { id: 1, name: 'Escritório', armed: false },
    { id: 2, name: 'Depósito', armed: true },
  ]);
  const [loading, setLoading] = useState(false); // Novo estado para o teste

  // 3. LÓGICA DE GERENCIAMENTO (ALARMES + API)
  const handleTogglePartition = async (partition: Partition) => {
    const action = partition.armed ? 'DESARMAR' : 'ARMAR';

    Alert.alert(
      "Confirmar Operação",
      `Deseja realmente ${action} o setor: ${partition.name}?`,
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Confirmar", 
          onPress: async () => {
            setLoading(true);
            try {
              // Chamada para o servidor (Rota de Teste que criamos)
              const response = await api.post('/alarm/activate', {
                partitionId: partition.id,
                partitionName: partition.name,
                action: action
              });

              if (response.status === 200) {
                // Só muda o visual se o servidor confirmar
                setPartitions(prev => prev.map(p => 
                  p.id === partition.id ? { ...p, armed: !p.armed } : p
                ));
                Alert.alert("Sucesso", response.data.message);
              }
            } catch (error: any) {
              const msg = error.response?.data?.message || "Servidor offline ou erro na rede.";
              Alert.alert("Erro de Conexão", msg);
              console.log("LOG: Erro ao enviar comando para o servidor.");
            } finally {
              setLoading(false);
            }
          } 
        }
      ]
    );
  };

  // 4. LÓGICA DE CONTATO E SUPORTE (Mantido)
  const handleEmergencyCall = () => {
    Linking.openURL('tel:556699644987').catch(() => 
      Alert.alert("Erro", "Não foi possível iniciar a chamada.")
    );
  };

  const handleWhatsAppSuporte = async () => {
    const phoneNumber = '556699644987';
    const message = encodeURIComponent('Olá! Preciso de suporte técnico para meu sistema de alarme.');
    const url = `whatsapp://send?phone=${phoneNumber}&text=${message}`;

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert("WhatsApp", "Aplicativo não instalado no dispositivo.");
      }
    } catch {
      Alert.alert("Erro", "Ocorreu um problema ao abrir o WhatsApp.");
    }
  };

  const handleLogout = () => {
    Alert.alert("Sair", "Deseja encerrar sua sessão?", [
      { text: "Cancelar", style: "cancel" },
      { 
        text: "Sair", 
        style: "destructive", 
        onPress: () => navigation.reset({ index: 0, routes: [{ name: 'Login' }] }) 
      }
    ]);
  };

  // 5. RENDERIZAÇÃO
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <View style={AppStyles.header}>
        <Text style={AppStyles.title}>Painel Alarme</Text>
        <Text style={AppStyles.subtitle}>SISTEMA CONECTADO</Text>
      </View>

      <View style={AppStyles.body}>
        {/* Overlay de carregamento para não bugar o Switch durante a chamada */}
        {loading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#1eeb77" />
          </View>
        )}

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionTitle}>PARTIÇÕES DO IMÓVEL</Text>
          
          {partitions.map(item => (
            <View key={item.id} style={styles.partitionCard}>
              <View style={[styles.iconCircle, { backgroundColor: item.armed ? '#e8fdf0' : '#fff4e5' }]}>
                <Icon 
                  name={item.armed ? "verified-user" : "report-problem"} 
                  size={24} 
                  color={item.armed ? '#1eeb77' : '#FFC107'} 
                />
              </View>
              
              <View style={styles.partitionTextContainer}>
                <Text style={styles.partitionName}>{item.name}</Text>
                <Text style={[styles.partitionStatus, { color: item.armed ? '#1eeb77' : '#FF9800' }]}>
                  {item.armed ? '● PROTEGIDO' : '○ DESPROTEGIDO'}
                </Text>
              </View>

              <Switch
                trackColor={{ false: "#eee", true: "#1eeb77" }}
                thumbColor={item.armed ? "#fff" : "#f4f3f4"}
                onValueChange={() => handleTogglePartition(item)}
                value={item.armed}
                disabled={loading} // Trava o switch durante o carregamento
              />
            </View>
          ))}

          <Text style={styles.sectionTitle}>CENTRAL DE AJUDA</Text>
          <View style={styles.contactGrid}>
            <TouchableOpacity 
              style={[styles.contactButton, { backgroundColor: '#84cc10' }]} 
              onPress={handleEmergencyCall}
            >
              <Icon name="phone-in-talk" size={20} color="#fff" />
              <Text style={styles.contactText}>MONITORAMENTO</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.contactButton, { backgroundColor: '#25D366' }]} 
              onPress={handleWhatsAppSuporte}
            >
              <Icon name="message" size={20} color="#fff" />
              <Text style={styles.contactText}>WHATSAPP</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.actionGrid}>
            <TouchableOpacity 
              style={styles.actionButton} 
              onPress={() => navigation.navigate('VisitaTecnica')}
            >
              <Icon name="build" size={20} color="#fff" />
              <Text style={styles.actionLabel}>MANUTENÇÃO</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionButton} 
              onPress={() => navigation.navigate('HistoryLogs')}
            >
              <Icon name="list-alt" size={20} color="#fff" />
              <Text style={styles.actionLabel}>EVENTOS</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <View style={AppStyles.footer}>
          <TouchableOpacity style={AppStyles.navButton} onPress={() => navigation.goBack()}>
            <Icon name="chevron-left" size={24} color="#fff" />
            <Text style={AppStyles.navButtonText}>Voltar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={AppStyles.logoffButton} onPress={handleLogout}>
            <Icon name="power-settings-new" size={22} color="#fff" />
            <Text style={AppStyles.logoffText}>Sair</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// 6. ESTILOS LOCAIS (CONSERVADOS)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: {
    paddingHorizontal: 25,
    paddingTop: 40,
    paddingBottom: 150,
  },
  // Estilo novo para o loading sem quebrar o resto
  loadingOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.5)',
    zIndex: 999
  },
  sectionTitle: { 
    color: '#004d7a', // Ajustado para ser visível no fundo branco
    fontSize: 12, 
    fontWeight: 'bold', 
    marginBottom: 15,
    marginTop: 10,
    letterSpacing: 1.2,
    textTransform: 'uppercase'
  },
  partitionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 25,
    marginBottom: 12,
    elevation: 3,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  partitionTextContainer: { flex: 1, marginLeft: 15 },
  partitionName: { color: '#004d7a', fontSize: 17, fontWeight: 'bold' },
  partitionStatus: { fontSize: 11, fontWeight: 'bold', marginTop: 3 },
  contactGrid: { flexDirection: 'row', gap: 12 },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    height: 55,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactText: { color: '#fff', fontWeight: 'bold', marginLeft: 8, fontSize: 12 },
  actionGrid: { flexDirection: 'row', gap: 12, marginTop: 15 },
  actionButton: {
    flex: 1,
    backgroundColor: '#004d7a', // Cor sólida para os botões de ação serem visíveis
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
  },
  actionLabel: { color: '#fff', fontSize: 11, fontWeight: 'bold', marginTop: 8 },
});