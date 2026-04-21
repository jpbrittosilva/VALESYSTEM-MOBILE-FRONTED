import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const AppStyles = StyleSheet.create({
  // Container principal
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  
  // Cabeçalho
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 25,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#004d7a',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontSize: 11,
    color: '#1eeb77',
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: -2,
  },

  // Área Azul Curvada
  body: {
    flex: 1,
    backgroundColor: '#004d7a',
    borderTopLeftRadius: 80, 
    borderTopRightRadius: 80,
    width: '100%',
    overflow: 'hidden', 
  },

  centerContent: {
    flexGrow: 1,
    paddingTop: 40,
    paddingBottom: 120,
    alignItems: 'center',
  },

  // Grid
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 10,
  },

  // Cards
  card: {
    width: width * 0.4,
    height: width * 0.4,
    backgroundColor: '#fff',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 12,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  cardText: {
    marginTop: 12,
    fontSize: 13,
    fontWeight: 'bold',
    color: '#004d7a',
    textAlign: 'center',
    paddingHorizontal: 5,
  },

  // Rodapé
  footer: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 35,
    paddingTop: 15,
    gap: 15,
    width: '100%',
    backgroundColor: 'transparent',
  },

  // Botões
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)', 
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  navButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  logoffButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff4b4b',
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 18,
    elevation: 5,
  },
  logoffText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },

  // Inputs
  inputCard: {
    backgroundColor: '#f5f7fa',
    width: '90%',
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e1e8ef',
  },

  // Sugestões de Data/Hora
  dateSuggestionText: {
    fontSize: 12,
    color: '#888',
    marginTop: 5,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  dateHighlight: {
    color: '#004d7a',
    fontWeight: 'bold',
  }
});