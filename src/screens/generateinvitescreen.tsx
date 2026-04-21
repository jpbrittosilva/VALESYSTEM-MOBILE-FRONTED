import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, 
  Alert, StatusBar, ActivityIndicator, ScrollView 
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import DateTimePicker from '@react-native-community/datetimepicker';

// --- CONFIGURAÇÃO DA API (IP PÚBLICO) ---
const API_URL = 'http://177.23.184.142:3030';

export default function GenerateInviteScreen({ navigation }: any) {
  const [nomeVisitante, setNomeVisitante] = useState('');
  const [dataVisita, setDataVisita] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const formatarData = (data: Date) => {
    return data.toLocaleDateString('pt-BR');
  };

  const handleGenerateInvite = async () => {
    if (!nomeVisitante.trim()) {
      Alert.alert('Erro', 'Por favor, digite o nome do visitante.');
      return;
    }

    setLoading(true);

    // Controle de Timeout para rede instável
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(`${API_URL}/generate-invite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nomeVisitante: nomeVisitante.trim(),
          dataVisita: formatarData(dataVisita),
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      // Verificação de segurança antes de dar o parse no JSON
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new TypeError("O servidor não enviou um JSON válido!");
      }

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Sucesso', 'Convite gerado com sucesso!', [
          { text: 'OK', onPress: () => navigation.goBack() }
        ]);
      } else {
        Alert.alert('Erro', data.message || 'Erro ao salvar convite.');
      }
    } catch (error: any) {
      if (error.name === 'AbortError') {
        Alert.alert('Erro', 'O servidor demorou muito a responder.');
      } else {
        Alert.alert('Erro de Conexão', 'Verifique se o servidor na empresa está rodando.');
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
        <TouchableOpacity onPress={() => navigation.goBack()} style={localStyles.backButton}>
          <Icon name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={localStyles.headerTitle}>Novo Convite</Text>
      </View>

      <ScrollView contentContainerStyle={localStyles.formArea}>
        <Icon name="qr-code-2" size={80} color="#004d7a" style={{ alignSelf: 'center', marginBottom: 20 }} />
        
        <Text style={localStyles.label}>Nome do Visitante</Text>
        <View style={localStyles.inputContainer}>
          <Icon name="person" size={20} color="#004d7a" />
          <TextInput
            style={localStyles.input}
            placeholder="Digite o nome completo"
            value={nomeVisitante}
            onChangeText={setNomeVisitante}
          />
        </View>

        <Text style={localStyles.label}>Data da Visita</Text>
        <TouchableOpacity 
          style={localStyles.inputContainer} 
          onPress={() => setShowDatePicker(true)}
        >
          <Icon name="event" size={20} color="#004d7a" />
          <Text style={localStyles.inputText}>{formatarData(dataVisita)}</Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={dataVisita}
            mode="date"
            display="default"
            onChange={(event, selectedDate) => {
              setShowDatePicker(false);
              if (selectedDate) setDataVisita(selectedDate);
            }}
          />
        )}

        <TouchableOpacity 
          style={localStyles.generateButton} 
          onPress={handleGenerateInvite}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Icon name="check-circle" size={20} color="#fff" style={{ marginRight: 10 }} />
              <Text style={localStyles.buttonText}>GERAR CONVITE</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const localStyles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#fff' },
  headerArea: { 
    backgroundColor: '#004d7a', 
    height: 100, 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 20,
    paddingTop: 30 
  },
  backButton: { marginRight: 15 },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  formArea: { padding: 30 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#004d7a', marginBottom: 8, marginTop: 15 },
  inputContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#f5f5f5', 
    borderRadius: 12, 
    paddingHorizontal: 15, 
    height: 55,
    borderWidth: 1,
    borderColor: '#eee'
  },
  input: { flex: 1, marginLeft: 10, color: '#333' },
  inputText: { marginLeft: 10, color: '#333', fontSize: 16 },
  generateButton: { 
    backgroundColor: '#004d7a', 
    height: 60, 
    borderRadius: 15, 
    flexDirection: 'row',
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 40,
    elevation: 4
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});