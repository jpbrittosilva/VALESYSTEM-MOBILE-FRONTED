import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ActivityIndicator, 
  StatusBar, 
  ScrollView, 
  Alert 
} from 'react-native';
import { AppStyles } from '../styles/appstyles';    
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function CameraScreen({ navigation }: any) {
  const [loading, setLoading] = useState(true);

  // Simula o carregamento do streaming ao abrir a tela
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    Alert.alert(
      "Sair",
      "Deseja encerrar sua sessão de monitoramento?",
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

  // Componente interno para renderizar cada quadro de câmera
  const CameraBox = ({ label, icon }: { label: string, icon: string }) => (
    <View style={styles.cameraContainer}>
      {loading ? (
        <ActivityIndicator size="small" color="#1eeb77" />
      ) : (
        <>
          <View style={styles.liveTag}>
            <View style={styles.dot} />
            <Text style={styles.liveText}>AO VIVO</Text>
          </View>
          <Icon name={icon} size={40} color="rgba(255,255,255,0.15)" />
          <View style={styles.labelBar}>
            <Text style={styles.labelText}>{label}</Text>
          </View>
        </>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Cabeçalho Branco */}
      <View style={AppStyles.header}>
        <Text style={AppStyles.title}>Câmeras</Text>
        <Text style={AppStyles.subtitle}>MONITORAMENTO EM TEMPO REAL</Text>
      </View>

      {/* Corpo Azul Curvado */}
      <View style={AppStyles.body}>
        <ScrollView 
          contentContainerStyle={styles.centerContent} 
          showsVerticalScrollIndicator={false}
        >
          
          <Text style={styles.guideText}>SELECIONE UMA CÂMERA PARA AMPLIAR</Text>

          {/* Grid de Câmeras */}
          <View style={styles.gridCustom}>
            <View style={styles.row}>
              <CameraBox label="Portaria Principal" icon="door-front" />
              <CameraBox label="Garagem G1" icon="directions-car" />
            </View>
            
            <View style={styles.row}>
              <CameraBox label="Área de Lazer" icon="pool" />
              <CameraBox label="Hall Elevadores" icon="apartment" />
            </View>
          </View>

          <TouchableOpacity style={styles.historyButton} activeOpacity={0.7}>
            <Icon name="cloud-queue" size={22} color="#1eeb77" />
            <Text style={styles.historyText}>VER GRAVAÇÕES EM NUVEM</Text>
          </TouchableOpacity>

        </ScrollView>

        {/* Rodapé de Navegação */}
        <View style={AppStyles.footer}>
          <TouchableOpacity
            style={AppStyles.navButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-back" size={20} color="#fff" />
            <Text style={AppStyles.navButtonText}>Voltar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={AppStyles.logoffButton}
            onPress={handleLogout}
          >
            <Icon name="logout" size={20} color="#fff" />
            <Text style={AppStyles.logoffText}>Sair</Text>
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
  centerContent: {
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 120,
    alignItems: 'center',
  },
  guideText: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 20,
  },
  gridCustom: {
    width: '100%',
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    height: 160,
    marginBottom: 12,
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(30, 235, 119, 0.2)', 
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    elevation: 5,
  },
  liveTag: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    zIndex: 10,
  },
  liveText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '900',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ff4444',
    marginRight: 5,
  },
  labelBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingVertical: 8,
  },
  labelText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  historyButton: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.05)',
    width: '100%',
    padding: 18,
    borderRadius: 20,
    marginTop: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  historyText: {
    color: '#fff',
    marginLeft: 10,
    fontWeight: 'bold',
    fontSize: 13,
    letterSpacing: 1,
  },
});