import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  TextInput, 
  Alert, 
  StatusBar, 
  ScrollView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { AppStyles } from '../styles/appstyles'; // Importando seu padrão
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function VisitaTecnicaScreen({ navigation }: any) {
  const [descricao, setDescricao] = useState('');

  // 1. LÓGICA DE ENVIO
  const handleEnviarOS = () => {
    if (!descricao.trim()) {
      Alert.alert("Campo Vazio", "Por favor, descreva o problema ou o ajuste necessário.");
      return;
    }

    // Simulação de envio
    Alert.alert(
      "Solicitação Enviada", 
      "Sua Ordem de Serviço foi aberta com sucesso. Nossa central entrará em contato em breve.",
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={AppStyles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        
        {/* HEADER PADRONIZADO */}
        <View style={AppStyles.header}>
          <Text style={AppStyles.title}>Suporte</Text>
          <Text style={AppStyles.subtitle}>ORDEM DE SERVIÇO TÉCNICO</Text>
        </View>

        <View style={AppStyles.body}>
          <ScrollView 
            contentContainerStyle={styles.scrollContent} 
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            
            {/* CARD DE FORMULÁRIO */}
            <View style={styles.formCard}>
              <View style={styles.iconHeader}>
                <Icon name="engineering" size={32} color="#004d7a" />
              </View>
              
              <Text style={styles.label}>Descreva o problema ou ajuste:</Text>
              
              <TextInput 
                style={styles.input}
                placeholder="Ex: Sensor da sala disparando falso ou câmera 02 sem imagem..."
                placeholderTextColor="#bbb"
                multiline
                numberOfLines={6}
                value={descricao}
                onChangeText={setDescricao}
                textAlignVertical="top"
              />

              <TouchableOpacity 
                style={styles.sendButton} 
                activeOpacity={0.8}
                onPress={handleEnviarOS}
              >
                <Icon name="send" size={20} color="#004d7a" style={{ marginRight: 10 }} />
                <Text style={styles.sendButtonText}>ENVIAR SOLICITAÇÃO</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.infoText}>
              Abertura de chamados disponível 24h. Atendimento técnico em horário comercial.
            </Text>

          </ScrollView>

          {/* FOOTER PADRONIZADO */}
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
              onPress={() => navigation.navigate('Home')}
            >
              <Icon name="home" size={20} color="#fff" />
              <Text style={AppStyles.logoffText}>Início</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

// 2. ESTILOS LOCAIS (Ajustes finos para esta tela)
const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 40,
    paddingBottom: 150, // Espaço para o footer fixo
    alignItems: 'center',
  },
  formCard: {
    backgroundColor: '#fff',
    width: '100%',
    borderRadius: 30,
    padding: 25,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  iconHeader: {
    alignItems: 'center',
    marginBottom: 15,
  },
  label: { 
    color: '#004d7a', 
    fontWeight: 'bold', 
    marginBottom: 12, 
    fontSize: 14,
    textAlign: 'center'
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    padding: 15,
    height: 150,
    color: '#333',
    borderWidth: 1,
    borderColor: '#eee',
    fontSize: 15,
  },
  sendButton: {
    flexDirection: 'row',
    backgroundColor: '#1eeb77', // Verde neon padrão
    height: 55,
    marginTop: 20,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  sendButtonText: { 
    color: '#004d7a', 
    fontWeight: 'bold', 
    fontSize: 15 
  },
  infoText: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 16,
    paddingHorizontal: 20,
  }
});