import React from 'react';
import { View, Text } from 'react-native';
import { AppStyles } from '../styles/appstyles';

type ScreenLayoutProps = {
  title: string;
  children: React.ReactNode;
};

export default function ScreenLayout({ title, children }: ScreenLayoutProps) {
  return (
    <View style={AppStyles.container}>
      {/* Topo branco */}
      <View style={AppStyles.header}>
        <Text style={AppStyles.title}>{title}</Text>
      </View>

      {/* Área azul com conteúdo */}
      <View style={AppStyles.body}>
        {children}
      </View>
    </View>
  );
}