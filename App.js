// import React from 'react';
// import Routes from './src/Utils/Routes'; // Points to your Routes.js

// export default Routes;
// App.js  ← This must be your real root file (project root)
import React, { useEffect, useRef, useState } from 'react';
import { useColorScheme, Animated, Easing, Image } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import Routes from './src/Utils/Routes'; // your navigation file
import { Colors, Fonts } from './src/Utils';

export default function App() {
  const scheme = useColorScheme();
  const [showSplash, setShowSplash] = useState(true);
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.8)).current;
  const logoRotate = useRef(new Animated.Value(0)).current;
  const nameOpacity = useRef(new Animated.Value(0)).current;
  const nameTranslateY = useRef(new Animated.Value(10)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const sequence = Animated.sequence([
      Animated.parallel([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 900,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(logoScale, {
          toValue: 1,
          duration: 900,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(logoRotate, {
          toValue: 2,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(nameOpacity, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(nameTranslateY, {
          toValue: 0,
          duration: 700,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]);

    sequence.start(() => {
      setTimeout(() => {
        setShowSplash(false);
      }, 1500); // slower + longer splash
    });
  }, [logoOpacity, logoScale, nameOpacity, nameTranslateY, taglineOpacity]);

  const logoRotation = logoRotate.interpolate({
    inputRange: [0, 1, 2],
    outputRange: ['0deg', '360deg', '0deg'],
  });

  const theme = {
    dark: scheme === 'dark',
    colors: {
      // ← Your existing colors (keep them exactly!)
      themeType: scheme === 'dark' ? 'dark' : 'light',
      textColor: scheme === 'dark' ? Colors.WHITEONE : Colors.BLACK,
      cardText: Colors.WHITEONE,
      lightTextColor:
        scheme === 'dark' ? Colors.THEMEWHITE : Colors.BLACKTRANSPARENT,
      bgColor: scheme === 'dark' ? Colors.THEMEDARKBLACK : Colors.PRIMARY,
      fgColor: scheme === 'dark' ? Colors.THEMEBLACK : Colors.WHITEONE,
      background: scheme === 'dark' ? Colors.THEMEDARKBLACK : Colors.WHITE,
      imageBG: Colors.LIGHTGREY,
      imageFill: scheme === 'dark' ? Colors.THEMEWHITE : Colors.BLACK,
      menuBar: scheme === 'dark' ? Colors.THEMEDARKBLACK : Colors.THEMEWHITE,
      menuBarFill: scheme === 'dark' ? Colors.THEMEBLACK : Colors.VERYLIGHTGREY,
      hamFill: scheme === 'dark' ? Colors.BLACK : Colors.PRIMARY,
      countColorUnselected:
        scheme === 'dark' ? Colors.THEMEBLACK : Colors.WHITEONE,
      countColorSelected: Colors.PRIMARY,

      // ADD THESE 4 LINES — THIS FIXES THE ERROR FOREVER
      primary: Colors.PRIMARY,
      card: scheme === 'dark' ? Colors.THEMEBLACK : Colors.WHITE,
      text: scheme === 'dark' ? Colors.WHITEONE : Colors.BLACK,
      border: scheme === 'dark' ? '#333' : '#ddd',
    },
    fonts: {
      regular: Fonts.regular, // Your regular font
      medium: Fonts.medium, // Your medium font
      light: Fonts.light, // Your light font (if you have it)
      thin: Fonts.thin, // Optional
    },
  };

  return (
    <SafeAreaProvider>
      {showSplash ? (
        <Animated.View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#0F172A',
          }}
        >
          <Animated.View
            style={{
              opacity: logoOpacity,
              transform: [{ scale: logoScale }, { rotate: logoRotation }],
              marginBottom: 16,
              borderRadius: 40,
              borderWidth: 2,
              borderColor: '#38BDF8',
              paddingVertical: 12,
              paddingHorizontal: 12,
              backgroundColor: 'rgba(15,23,42,0.6)',
            }}
          >
            <Image
              source={require('./src/Assets/Images/image.png')}
              style={{ width: 72, height: 72, resizeMode: 'contain' }}
            />
          </Animated.View>
          <Animated.Text
            style={{
              opacity: nameOpacity,
              transform: [{ translateY: nameTranslateY }],
              fontSize: 28,
              color: '#FFFFFF',
              fontWeight: '700',
              marginBottom: 8,
            }}
          >
            Welcome to CodeVerse
          </Animated.Text>
          <Animated.Text
            style={{
              opacity: taglineOpacity,
              fontSize: 16,
              color: '#94A3B8',
            }}
          >
            Learn. Build. Launch.
          </Animated.Text>
        </Animated.View>
      ) : (
        <NavigationContainer theme={theme}>
          <Routes />
        </NavigationContainer>
      )}
    </SafeAreaProvider>
  );
}
