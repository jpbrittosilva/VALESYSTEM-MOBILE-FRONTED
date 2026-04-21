import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// --- IMPORTAÇÃO DAS TELAS ---
import LoginScreen from './src/screens/loginscreen';
import HomeScreen from './src/screens/homescreen';
import RegisterScreen from './src/screens/registerscreen';
import CodeValidationScreen from './src/screens/codevalidationscreen';

// Módulo: Controle de Acesso
import ControleAcessoScreen from './src/screens/controleacessoscreen';
import GenerateInviteScreen from './src/screens/generateinvitescreen';
import MyVisitorsScreen from './src/screens/myvisitorsscreen';
import AccessHistoryScreen from './src/screens/accesshistoryscreen';
import VisitaTecnicaScreen from './src/screens/visitatecnicascreen';

// Módulo: Segurança e Automação
import CameraScreen from './src/screens/camerascreen';
import AlarmeScreen from './src/screens/alarmescreen';
import MusicScreen from './src/screens/musicscreen';

// Módulo: Logs e Históricos Extras
import HistoryLogsAtivacaoScreen from './src/screens/historylogsativacaoscreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{ 
          headerShown: false,
          animation: 'fade_from_bottom', 
          orientation: 'portrait', // Trava o app em pé para evitar bugs de layout no login
          contentStyle: { backgroundColor: '#fff' } // Evita flashes de cor estranha entre trocas de tela
        }} 
      >
        {/* --- FLUXO DE AUTENTICAÇÃO --- */}
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ gestureEnabled: false }} 
        />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="CodeValidation" component={CodeValidationScreen} />

        {/* --- FLUXO PRINCIPAL --- */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ gestureEnabled: false }} 
        />
        
        {/* --- MÓDULO: CONTROLE DE ACESSO --- */}
        {/* A partir daqui o usuário gerencia convites e vê quem entrou */}
        <Stack.Screen name="ControleAcesso" component={ControleAcessoScreen} />
        <Stack.Screen name="GenerateInvite" component={GenerateInviteScreen} />
        <Stack.Screen name="MyVisitors" component={MyVisitorsScreen} />
        <Stack.Screen name="AccessHistory" component={AccessHistoryScreen} />
        <Stack.Screen name="VisitaTecnica" component={VisitaTecnicaScreen} />
        
        {/* --- MÓDULO: SEGURANÇA E OUTROS --- */}
        <Stack.Screen name="Cameras" component={CameraScreen} />
        <Stack.Screen name="Alarme" component={AlarmeScreen} />
        <Stack.Screen name="Musica" component={MusicScreen} />
        <Stack.Screen name="HistoryLogs" component={HistoryLogsAtivacaoScreen} />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}