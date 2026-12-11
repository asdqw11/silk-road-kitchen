import { StyleSheet, Text, View } from 'react-native';

import type { DishPhoto } from '@/types/models';

type DishArtworkProps = {
  photo: DishPhoto;
  size?: 'card' | 'large';
};

export function DishArtwork({ photo, size = 'card' }: DishArtworkProps) {
  return (
    <View
      accessibilityLabel="Illustrated dish placeholder"
      style={[
        styles.artwork,
        { backgroundColor: photo.backgroundColor },
        size === 'large' ? styles.large : styles.card,
      ]}>
      <Text style={size === 'large' ? styles.largeEmoji : styles.cardEmoji}>{photo.emoji}</Text>
      <View style={styles.caption}>
        <Text style={styles.captionText}>SILK ROAD KITCHEN</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  artwork: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  card: {
    height: 148,
  },
  large: {
    height: 270,
    borderRadius: 24,
  },
  cardEmoji: {
    fontSize: 68,
  },
  largeEmoji: {
    fontSize: 112,
  },
  caption: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.72)',
  },
  captionText: {
    color: '#52634F',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
});
