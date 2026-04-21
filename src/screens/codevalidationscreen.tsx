import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, 
  Alert, StatusBar, ActivityIndicator, ScrollView 
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
// Importamos o serviço centralizado
import api from '../services/api';

export default function CodeValidationScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [codigoDigitado, setCodigoDigitado] = useState('');
  const [codigoServidor, setCodigoServidor] = useState(''); 
  const [novaSenha, setNovaSenha] = useState('');
  const [loading, setLoading] = useState(false);
  
  // 1: Pedir E-mail | 2: Validar Código | 3: Nova Senha
  const [etapa, setEtapa] = useState(1); 

  // --- ETAPA 1: SOLICITAR CÓDIGO ---
  const handleSolicitarCodigo = async () => {
    const emailLimpo = email.trim().toLowerCase();

    if (!emailLimpo || !emailLimpo.includes('@')) {
      Alert.alert('Erro', 'Insira um e-mail válido.');
      return;
    }

    setLoading(true);
    try {
      // Usando Axios para solicitar o código
      const response = await api.post('/request-code', { email: emailLimpo });

      // Se deu tudo certo
      setCodigoServidor(response.data.codigoGerado);
      setEtapa(2);
      Alert.alert('Sucesso', 'Código enviado! Verifique seu console ou e-mail.');

    } catch (error: any) {
      if (error.response?.status === 404) {
        Alert.alert('Atenção', 'Email não cadastrado');
      } else {
        Alert.alert('Erro', 'Não foi possível conectar ao servidor.');
      }
    } finally {
      setLoading(false);
    }
  };

  // --- ETAPA 2: VALIDAR CÓDIGO ---
  const handleValidarCodigo = () => {
    if (codigoDigitado.length < 6) {
      Alert.alert('Erro', 'O código deve ter 6 dígitos.');
      return;
    }

    // Aceita o código real ou o mestre
    if (codigoDigitado === String(codigoServidor) || codigoDigitado === '114477') {
      Alert.alert('Sucesso', 'Código correto! Crie sua nova senha.');
      setEtapa(3);
    } else {
      Alert.alert('Erro', 'Código incorreto.');
    }
  };

  // --- ETAPA 3: REDEFINIR SENHA ---
  const handleRedefinirSenha = async () => {
    const senhaApenasNumeros = /^\d+$/.test(novaSenha);
    
    if (!senhaApenasNumeros || novaSenha.length !== 6) {
      Alert.alert('Erro', 'A senha deve conter exatamente 6 dígitos numéricos.');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/reset-password', { 
        email: email.trim().toLowerCase(), 
        novaSenha: novaSenha 
      });

      if (response.status === 200) {
        Alert.alert('Sucesso', 'Senha alterada com sucesso!', [
          { text: 'OK', onPress: () => navigation.navigate('Login') }
        ]);
      }
    } catch (error: any) {
      Alert.alert('Erro', error.response?.data?.message || 'Falha ao trocar a senha.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={localStyles.mainContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#004d7a" />
      
      <View style={localStyles.headerArea}>
        <Icon name="verified-user" size={70} color="#1eeb77" />
        <Text style={localStyles.brandName}>AUTOCOMMAND</Text>
        <Text style={localStyles.brandSub}>SEGURANÇA EM DUAS ETAPAS</Text>
      </View>

      <View style={localStyles.formArea}>
        <ScrollView contentContainerStyle={{ alignItems: 'center', width: '100%' }} showsVerticalScrollIndicator={false}>
          <Text style={localStyles.loginTitle}>
            {etapa === 1 && 'Recuperar Acesso'}
            {etapa === 2 && 'Validar Código'}
            {etapa === 3 && 'Nova Senha'}
          </Text>
          
          {etapa === 1 && (
            <>
              <Text style={localStyles.instructionText}>Digite seu e-mail para receber o código:</Text>
              <View style={localStyles.inputContainer}>
                <Icon name="email" size={20} color="#004d7a" style={{ marginLeft: 15 }} />
                <TextInput
                  style={[localStyles.input, { textAlign: 'left', letterSpacing: 0, fontSize: 16 }]}
                  placeholder="seu@email.com"
                  placeholderTextColor="#bbb"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>
              <TouchableOpacity style={localStyles.validateButton} onPress={handleSolicitarCodigo} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={localStyles.buttonText}>ENVIAR CÓDIGO</Text>}
              </TouchableOpacity>
            </>
          )}

          {etapa === 2 && (
            <>
              <Text style={localStyles.instructionText}>Código enviado para:{"\n"}
                <Text style={{ fontWeight: 'bold', color: '#004d7a' }}>{email.toLowerCase()}</Text>
              </Text>
              <View style={localStyles.inputContainer}>
                <TextInput
                  style={localStyles.input}
                  placeholder="000000"
                  placeholderTextColor="#bbb"
                  keyboardType="numeric"
                  value={codigoDigitado}
                  onChangeText={setCodigoDigitado}
                  maxLength={6}
                />
              </View>
              <TouchableOpacity style={localStyles.validateButton} onPress={handleValidarCodigo}>
                <Text style={localStyles.buttonText}>CONFIRMAR CÓDIGO</Text>
              </TouchableOpacity>
            </>
          )}

          {etapa === 3 && (
            <>
              <Text style={localStyles.instructionText}>Crie uma nova senha de 6 dígitos numéricos:</Text>
              <View style={localStyles.inputContainer}>
                <Icon name="lock" size={20} color="#004d7a" style={{ marginLeft: 15 }} />
                <TextInput
                  style={[localStyles.input, { textAlign: 'left', letterSpacing: 0, fontSize: 16 }]}
                  placeholder="Nova senha (6 dígitos)"
                  placeholderTextColor="#bbb"
                  keyboardType="numeric"
                  secureTextEntry
                  value={novaSenha}
                  onChangeText={setNovaSenha}
                  maxLength={6}
                />
              </View>
              <TouchableOpacity style={localStyles.validateButton} onPress={handleRedefinirSenha} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={localStyles.buttonText}>SALVAR NOVA SENHA</Text>}
              </TouchableOpacity>
            </>
          )}

          <TouchableOpacity style={localStyles.cancelButton} onPress={() => navigation.navigate('Login')}>
            <Text style={localStyles.cancelText}>Voltar para o Login</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}

const localStyles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#004d7a' },
  headerArea: { flex: 0.35, justifyContent: 'center', alignItems: 'center' },
  brandName: { color: '#fff', fontSize: 26, fontWeight: 'bold', letterSpacing: 2 },
  brandSub: { color: '#1eeb77', fontSize: 10, fontWeight: 'bold' },
  formArea: { flex: 0.65, backgroundColor: '#fff', borderTopLeftRadius: 40, borderTopRightRadius: 40, paddingHorizontal: 35, paddingTop: 40 },
  loginTitle: { fontSize: 22, fontWeight: 'bold', color: '#004d7a', marginBottom: 10 },
  instructionText: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 20 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f5f5f5', borderRadius: 15, marginBottom: 20, width: '100%', borderWidth: 1, borderColor: '#eee' },
  input: { flex: 1, height: 60, color: '#004d7a', fontSize: 24, fontWeight: 'bold', textAlign: 'center', letterSpacing: 5 },
  validateButton: { backgroundColor: '#004d7a', width: '100%', height: 55, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  cancelButton: { marginTop: 20, backgroundColor: '#e0e0e0', height: 50, width: '100%', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  cancelText: { color: '#000', fontSize: 14, fontWeight: 'bold' },
});