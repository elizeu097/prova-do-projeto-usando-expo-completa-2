import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Text, Animated } from 'react-native';
import { Video, ResizeMode } from 'expo-av';

export default function App() {
  // Configuração da animação (começa em 0 = invisível)
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Inicia a animação de surgimento suave (3 segundos)
    Animated.timing(fadeAnim, {
      toValue: 1, 
      duration: 3000,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <View style={estilos.container}>
      {/* VÍDEO DE FUNDO */}
      <Video
        // Ajustado para o caminho que você mencionou (assets/imagens)
        source={require('./assets/imagens/skyline1.mp4')}
        style={StyleSheet.absoluteFill}
        resizeMode={ResizeMode.COVER}
        shouldPlay
        isLooping
        isMuted
      />
      
      {/* CAMADA ESCURA E TEXTO ANIMADO */}
      <Animated.View style={[estilos.overlay, { opacity: fadeAnim }]}>
        <Text style={estilos.titulo}>Urban Skyline</Text>
        <View style={estilos.linha} />
        <Text style={estilos.subtitulo}>A cidade nunca dorme</Text>
      </Animated.View>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // Esse fundo preto transparente ajuda a ler o texto sobre o vídeo
    backgroundColor: 'rgba(0,0,0,0.4)', 
  },
  titulo: {
    color: 'white',
    fontSize: 42,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
  },
  subtitulo: {
    color: 'white',
    fontSize: 18,
    marginTop: 10,
    fontStyle: 'italic',
  },
  linha: {
    height: 2,
    width: 150,
    backgroundColor: 'white',
    marginTop: 5,
  }
});