import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { Header } from '../../CommonComponents';
import { Colors, Constants } from '../../Utils';
import styles from './styles';

const RatingScreen = props => {
  const theme = useTheme()?.colors;
  const [rating, setRating] = useState(0);
  const [showThanks, setShowThanks] = useState(false);
  const [comment, setComment] = useState('');
  const starScale = useRef(new Animated.Value(1)).current;

  const handleClose = () => {
    props?.navigation?.goBack();
  };

  const handleRate = value => {
    setRating(value);
    Animated.sequence([
      Animated.timing(starScale, {
        toValue: 1.1,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.spring(starScale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleSubmit = () => {
    if (!rating) {
      return;
    }
    setShowThanks(true);
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme?.fgColor }]}
    >
      <Header
        navigationProp={props?.navigation}
        back={true}
        title={Constants?.rateUs}
        menu={true}
      />

      <View style={styles.contentWrapper}>
        <View style={[styles.card, { backgroundColor: theme?.background }]}>
          <Text style={[styles.title, { color: theme?.textColor }]}>
            How was your experience?
          </Text>

          <Animated.View
            style={[
              styles.starsRow,
              {
                transform: [{ scale: starScale }],
              },
            ]}
          >
            {[1, 2, 3, 4, 5].map(value => (
              <TouchableOpacity
                key={value}
                activeOpacity={0.7}
                onPress={() => handleRate(value)}
              >
                <Text
                  style={[
                    styles.star,
                    value <= rating ? styles.starActive : null,
                  ]}
                >
                  ★
                </Text>
              </TouchableOpacity>
            ))}
          </Animated.View>

          <Text
            style={[
              styles.sectionLabel,
              { color: theme?.textColor },
            ]}
          >
            Add Photo
          </Text>

          <View style={styles.photosRow}>
            <View style={[styles.photoBox, styles.photoBoxFilled]}>
              <Text style={styles.photoIcon}>📷</Text>
            </View>
            <View style={styles.photoBox}>
              <Text style={styles.photoIcon}>＋</Text>
            </View>
            <View style={styles.photoBox}>
              <Text style={styles.photoIcon}>＋</Text>
            </View>
          </View>

          <Text
            style={[
              styles.sectionLabel,
              { color: theme?.textColor },
            ]}
          >
            Comment
          </Text>

          <TextInput
            style={styles.commentInput}
            placeholder="Type text here"
            placeholderTextColor={theme?.lightTextColor || Colors?.DARKGREY}
            multiline
            value={comment}
            onChangeText={setComment}
          />

          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.primaryButton,
              !rating ? styles.primaryButtonDisabled : null,
            ]}
            onPress={handleSubmit}
            disabled={!rating}
          >
            <Text style={styles.primaryButtonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={showThanks}
        onRequestClose={() => setShowThanks(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: theme?.background }]}>
            <Text style={[styles.modalTitle, { color: theme?.textColor }]}>Thank you!</Text>
            <Text
              style={[
                styles.modalSubtitle,
                { color: theme?.lightTextColor || theme?.textColor },
              ]}
            >
              Thanks for your feedback. Your rating helps us improve CodeVerse.
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.primaryButton}
              onPress={() => {
                setShowThanks(false);
                handleClose();
              }}
            >
              <Text style={styles.primaryButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default RatingScreen;
