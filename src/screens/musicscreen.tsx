import React from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import ScreenLayout from '../components/screenlayout';
import { AppStyles } from '../styles/appstyles';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function MusicScreen({ navigation }: any) {
  return (
    <ScreenLayout title="Música">
      {/* Card central */}
      <View style={AppStyles.grid}>
        <TouchableOpacity
          style={AppStyles.card}
          activeOpacity={0.8}
          onPress={() => Alert.alert('Play!', 'Tocando sua música favorita...')}
        >
          <Icon name="music-note" size={40} color="#1DB954" />
          <Text style={AppStyles.cardText}>MÚSICA</Text>
        </TouchableOpacity>
      </View>

      {/* Rodapé com botões lado a lado - Ajustado */}
      <View style={AppStyles.footer}>
        <TouchableOpacity
          style={AppStyles.navButton}
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
        >
          {/* Ícone com estilo local para evitar erro de tipagem */}
          <Icon name="arrow-back" size={22} color="#fff" style={localStyles.footerIcon} />
          <Text style={AppStyles.navButtonText}>Menu</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={AppStyles.logoffButton}
          activeOpacity={0.8}
          onPress={() => navigation.popToTop()}
        >
          {/* Ícone com estilo local para evitar erro de tipagem */}
          <Icon name="logout" size={22} color="#fff" style={localStyles.footerIcon} />
          <Text style={AppStyles.logoffText}>Sair</Text>
        </TouchableOpacity>
      </View>
    </ScreenLayout>
  );
}

// Estilos locais para garantir o funcionamento independente
const localStyles = StyleSheet.create({
  footerIcon: {
    marginRight: 8, // Espaçamento entre o ícone e o texto do botão
  },
});