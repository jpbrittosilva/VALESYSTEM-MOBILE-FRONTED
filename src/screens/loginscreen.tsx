import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
  ActivityIndicator,
  Keyboard
} from 'react-native';
import { AppStyles } from '../styles/appstyles';
import Icon from 'react-native-vector-icons/MaterialIcons';
// Importamos o serviço centralizado
import { authService } from '../services/authService';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    // Fecha o teclado ao clicar no botão
    Keyboard.dismiss();

    const emailLimpo = email.trim().toLowerCase();
    const senhaLimpa = senha.trim();

    if (!emailLimpo || !senhaLimpa) {
      Alert.alert('Campos Vazios', 'Por favor, informe seu e-mail e senha.');
      return;
    }

    setLoading(true);

    try {
      // Chamada via Axios através do Service
      const response = await authService.login(emailLimpo, senhaLimpa);

      if (response.status === 200) {
        console.log("✅ Login efetuado com sucesso!");
        navigation.navigate('Home');
      }
    } catch (error: any) {
      // O Axios captura erros 401 (senha errada) ou 404 (email não existe) aqui
      let mensagemErro = 'Não foi possível conectar ao servidor.';

      if (error.response) {
        // Erro vindo do server.js (ex: res.status(401).json({message: "..."}))
        mensagemErro = error.response.data.message || 'E-mail ou senha incorretos.';
      } else if (error.request) {
        // O servidor não respondeu (timeout ou rede fora)
        mensagemErro = 'Servidor AUTOCOMMAND indisponível. Verifique sua conexão.';
      }

      Alert.alert('Falha no Acesso', mensagemErro);
      console.error("Erro no login:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    navigation.navigate('CodeValidation');
  };

  return (
    <View style={localStyles.mainContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#004d7a" />
      
      <View style={localStyles.headerArea}>
        <Icon name="security" size={80} color="#1eeb77" />
        <Text style={localStyles.brandName}>AUTOCOMMAND</Text>
        <Text style={localStyles.brandSub}>Security & Automation</Text>
      </View>

      <View style={localStyles.formArea}>
        <Text style={localStyles.loginTitle}>Bem-vindo</Text>
        
        <View style={localStyles.inputContainer}>
          <Icon name="email" size={20} color="#004d7a" style={localStyles.inputIcon} />
          <TextInput
            style={localStyles.input}
            placeholder="seu@email.com"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            spellCheck={false}
          />
        </View>

        <View style={localStyles.inputContainer}>
          <Icon name="lock" size={20} color="#004d7a" style={localStyles.inputIcon} />
          <TextInput
            style={localStyles.input}
            placeholder="Sua senha"
            placeholderTextColor="#999"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />
        </View>

        <TouchableOpacity
          style={[AppStyles.card, localStyles.loginButton]}
          onPress={handleLogin}
          activeOpacity={0.8}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={localStyles.buttonText}>ENTRAR</Text>
          )}
        </TouchableOpacity>

        <View style={localStyles.extraOptions}>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={localStyles.linkText}>Criar conta</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleForgotPassword}>
            <Text style={localStyles.linkText}>Esqueceu a senha?</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const localStyles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#004d7a' },
  headerArea: { flex: 0.4, justifyContent: 'center', alignItems: 'center' },
  brandName: { color: '#fff', fontSize: 28, fontWeight: 'bold', marginTop: 10, letterSpacing: 2 },
  brandSub: { color: '#1eeb77', fontSize: 12, fontWeight: 'bold', letterSpacing: 1 },
  formArea: { flex: 0.6, backgroundColor: '#fff', borderTopLeftRadius: 40, borderTopRightRadius: 40, paddingHorizontal: 30, paddingTop: 40 },
  loginTitle: { fontSize: 22, fontWeight: 'bold', color: '#004d7a', marginBottom: 25, textAlign: 'center' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f5f5f5', borderRadius: 12, marginBottom: 15, paddingHorizontal: 15, borderWidth: 1, borderColor: '#eee' },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, height: 50, color: '#333' },
  loginButton: { backgroundColor: '#004d7a', width: '100%', height: 55, marginTop: 20, justifyContent: 'center', alignItems: 'center', borderRadius: 12, elevation: 5 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  extraOptions: { marginTop: 25, flexDirection: 'row', justifyContent: 'space-between' },
  linkText: { color: '#004d7a', fontSize: 14, fontWeight: '600' },
});