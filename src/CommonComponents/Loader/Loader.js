import React from 'react';
import { Text, View, ActivityIndicator } from 'react-native';
import styles from './styles';

const Loader = ({ loader }) => {
  if (!loader) {
    return null;
  }

  return (
    <View style={styles.overlay} pointerEvents="none">
      <View style={styles.card}>
        <ActivityIndicator
          animating={loader}
          color={styles.spinner.color}
          size="small"
        />
        <Text style={styles.text}>Please wait…</Text>
      </View>
    </View>
  );
};

export default Loader;
