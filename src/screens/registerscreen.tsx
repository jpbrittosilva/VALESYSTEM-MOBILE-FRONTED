import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, 
  Alert, StatusBar, ScrollView, ActivityIndicator 
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
// Importamos o serviço centralizado
import api from '../services/api';

export default function RegisterScreen({ navigation }: any) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  // Máscara de Telefone: (00) 00000-0000
  const aplicarMascaraTelefone = (valor: string) => {
    let numero = valor.replace(/\D/g, '');
    if (numero.length > 2) numero = `(${numero.substring(0, 2)}) ${numero.substring(2)}`;
    if (numero.length > 10) numero = `${numero.substring(0, 10)}-${numero.substring(10, 14)}`;
    setTelefone(numero);
  };

  const validarEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validarNome = (nome: string) => {
    const regex = /^[A-Za-zÀ-ÖØ-öø-ÿ ]{3,}(\s[A-Za-zÀ-ÖØ-öø-ÿ ]{2,})+$/;
    return regex.test(nome.trim());
  };

  const handleRegister = async () => {
    const emailLimpo = email.trim().toLowerCase();
    const nomeLimpo = nome.trim();
    const senhaLimpa = senha.trim();

    // Validações de Frontend
    if (!nomeLimpo || !emailLimpo || !telefone || !senhaLimpa) {
      Alert.alert('Campos Obrigatórios', 'Por favor, preencha todos os campos.');
      return;
    }

    if (!validarNome(nomeLimpo)) {
      Alert.alert('Nome Inválido', 'Insira seu nome completo (Nome e Sobrenome).');
      return;
    }

    if (!validarEmail(emailLimpo)) {
      Alert.alert('E-mail Inválido', 'Insira um e-mail válido.');
      return;
    }

    const senhaApenasNumeros = /^\d+$/.test(senhaLimpa);
    if (!senhaApenasNumeros || senhaLimpa.length !== 6) {
      Alert.alert('Senha Inválida', 'A senha deve conter exatamente 6 dígitos numéricos.');
      return;
    }

    setLoading(true);

    try {
      // Agora usamos o Axios (api.post)
      // O timeout de 15s já está configurado globalmente no api.ts
      const response = await api.post('/register', {
        nome: nomeLimpo,
        email: emailLimpo,
        telefone: telefone,
        senha: senhaLimpa
      });

      if (response.status === 201) {
        Alert.alert('Sucesso', 'Conta criada com sucesso!', [
          { text: 'OK', onPress: () => navigation.navigate('Login') }
        ]);
      }
    } catch (error: any) {
      // Tratamento de erro simplificado com Axios
      if (error.code === 'ECONNABORTED') {
        Alert.alert('Tempo Esgotado', 'O servidor demorou a responder. Verifique sua conexão.');
      } else {
        const msg = error.response?.data?.message || 'Não foi possível alcançar o servidor da empresa.';
        Alert.alert('Erro no Cadastro', msg);
      }
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={localStyles.mainContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#004d7a" />
      
      <View style={localStyles.headerArea}>
        <Icon name="person-add" size={60} color="#1eeb77" />
        <Text style={localStyles.brandName}>AUTOCOMMAND</Text>
        <Text style={localStyles.brandSub}>CRIAR NOVA CONTA</Text>
      </View>

      <View style={localStyles.formArea}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
          <Text style={localStyles.loginTitle}>Preencha seus dados</Text>
          
          <View style={localStyles.inputContainer}>
            <Icon name="person" size={20} color="#004d7a" style={localStyles.inputIcon} />
            <TextInput 
              style={localStyles.input} 
              placeholder="Nome Completo" 
              placeholderTextColor="#999" 
              value={nome} 
              onChangeText={setNome} 
            />
          </View>

          <View style={localStyles.inputContainer}>
            <Icon name="email" size={20} color="#004d7a" style={localStyles.inputIcon} />
            <TextInput 
              style={localStyles.input} 
              placeholder="E-mail" 
              placeholderTextColor="#999" 
              keyboardType="email-address" 
              autoCapitalize="none" 
              value={email} 
              onChangeText={setEmail} 
            />
          </View>

          <View style={localStyles.inputContainer}>
            <Icon name="phone" size={20} color="#004d7a" style={localStyles.inputIcon} />
            <TextInput 
              style={localStyles.input} 
              placeholder="Celular" 
              placeholderTextColor="#999" 
              keyboardType="phone-pad" 
              value={telefone} 
              onChangeText={aplicarMascaraTelefone} 
              maxLength={15} 
            />
          </View>

          <View style={localStyles.inputContainer}>
            <Icon name="lock" size={20} color="#004d7a" style={localStyles.inputIcon} />
            <TextInput 
              style={localStyles.input} 
              placeholder="Senha (6 dígitos numéricos)" 
              placeholderTextColor="#999" 
              secureTextEntry 
              keyboardType="numeric"
              maxLength={6}
              value={senha} 
              onChangeText={setSenha} 
            />
          </View>

          <TouchableOpacity 
            style={localStyles.registerButton} 
            onPress={handleRegister} 
            disabled={loading}
          >
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={localStyles.buttonText}>CADASTRAR</Text>}
          </TouchableOpacity>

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
  headerArea: { flex: 0.3, justifyContent: 'center', alignItems: 'center' },
  brandName: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginTop: 5 },
  brandSub: { color: '#1eeb77', fontSize: 11, fontWeight: 'bold' },
  formArea: { 
    flex: 0.7, 
    backgroundColor: '#fff', 
    borderTopLeftRadius: 40, 
    borderTopRightRadius: 40, 
    paddingHorizontal: 30, 
    paddingTop: 30 
  },
  loginTitle: { fontSize: 20, fontWeight: 'bold', color: '#004d7a', marginBottom: 20, textAlign: 'center' },
  inputContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#f5f5f5', 
    borderRadius: 12, 
    marginBottom: 12, 
    paddingHorizontal: 15, 
    borderWidth: 1, 
    borderColor: '#eee' 
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, height: 50, color: '#333' },
  registerButton: { 
    backgroundColor: '#004d7a', 
    height: 55, 
    marginTop: 10, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderRadius: 12,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  cancelButton: { 
    marginTop: 20, 
    backgroundColor: '#f0f0f0', 
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center'
  },
  cancelText: { color: '#555', fontSize: 14, fontWeight: 'bold' },
});