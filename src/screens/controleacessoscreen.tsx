import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  StatusBar, 
  ScrollView, 
  Alert 
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { AppStyles } from '../styles/appstyles'; 

export default function ControleAcessoScreen({ navigation }: any) {

  // Função de Logout - Agora o padrão do sistema
  const handleLogout = () => {
    Alert.alert(
      "Sair do Sistema",
      "Sua sessão será encerrada. Deseja continuar?",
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
    <View style={AppStyles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Topo Padronizado */}
      <View style={AppStyles.header}>
        <Text style={AppStyles.title}>Portaria Digital</Text>
        <Text style={AppStyles.subtitle}>GESTÃO DE CONTROLE DE ACESSO</Text>
      </View>

      {/* Área Azul Curvada */}
      <View style={AppStyles.body}>
        <ScrollView 
          contentContainerStyle={AppStyles.centerContent} 
          showsVerticalScrollIndicator={false}
        >
          
          <View style={AppStyles.grid}>
            
            {/* 1. GERAR CONVITE */}
            <TouchableOpacity
              style={AppStyles.card}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('GenerateInvite')}
            >
              <View style={[styles.iconWrapper, { backgroundColor: '#e8fdf0' }]}>
                <Icon name="qr-code-2" size={40} color="#1eeb77" />
              </View>
              <Text style={AppStyles.cardText}>GERAR CONVITE</Text>
            </TouchableOpacity>

            {/* 2. MEUS VISITANTES */}
            <TouchableOpacity
              style={AppStyles.card}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('MyVisitors')}
            >
              <View style={[styles.iconWrapper, { backgroundColor: '#e6eff5' }]}>
                <Icon name="people" size={40} color="#004d7a" />
              </View>
              <Text style={AppStyles.cardText}>VISITANTES</Text>
            </TouchableOpacity>

            {/* 3. HISTÓRICO DE ACESSO */}
            <TouchableOpacity
              style={AppStyles.card}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('AccessHistory')}
            >
              <View style={[styles.iconWrapper, { backgroundColor: '#fbe6eb' }]}>
                <Icon name="history" size={40} color="#b9033a" />
              </View>
              <Text style={AppStyles.cardText}>HISTÓRICO</Text>
            </TouchableOpacity>

            {/* 4. AJUSTES (Botão "Placeholder") */}
            <TouchableOpacity
              style={[AppStyles.card, { opacity: 0.6 }]}
              activeOpacity={0.7}
              onPress={() => Alert.alert("Configurações", "Módulo em manutenção.")}
            >
              <View style={[styles.iconWrapper, { backgroundColor: '#f2f2f2' }]}>
                <Icon name="admin-panel-settings" size={40} color="#999" />
              </View>
              <Text style={[AppStyles.cardText, { color: '#999' }]}>AJUSTES</Text>
            </TouchableOpacity>

          </View>
        </ScrollView>

        {/* Rodapé Fixo e Funcional */}
        <View style={AppStyles.footer}>
          <TouchableOpacity
            style={AppStyles.navButton}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('Home')}
          >
            <Icon name="home" size={22} color="#fff" />
            <Text style={AppStyles.navButtonText}>Início</Text>
          </TouchableOpacity>

          {/* Botão Sair - Agora usa o estilo vermelho do AppStyles */}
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

// Estilos locais específicos desta tela
const styles = StyleSheet.create({
  iconWrapper: {
    width: 65,
    height: 65,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    // Sombra interna leve para o ícone
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  }
});