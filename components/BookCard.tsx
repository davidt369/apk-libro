import Colors from '@/constants/colors';
import type { Book } from '@/types/book';
import { router } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  const handlePress = () => {
    router.push(`/book/${book.id}`);
  };

  const authors = book.authors?.join(', ') || 'Unknown Author';
  const imageUrl = book.imageLinks?.thumbnail?.replace('http:', 'https:') || 
                   book.imageLinks?.smallThumbnail?.replace('http:', 'https:');

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress} testID={`book-card-${book.id}`}>
      <View style={styles.imageContainer}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>📚</Text>
          </View>
        )}
      </View>
      
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.authors} numberOfLines={1}>
          {authors}
        </Text>
        {book.publishedDate && (
          <Text style={styles.year}>
            {new Date(book.publishedDate).getFullYear()}
          </Text>
        )}
        {book.categories && book.categories.length > 0 && (
          <Text style={styles.category} numberOfLines={1}>
            {book.categories[0]}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    width: 60,
    height: 90,
    borderRadius: 8,
    overflow: 'hidden',
    marginRight: 12,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.light.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: 4,
    lineHeight: 20,
  },
  authors: {
    fontSize: 14,
    color: Colors.light.tint,
    marginBottom: 4,
  },
  year: {
    fontSize: 12,
    color: Colors.light.muted,
    marginBottom: 2,
  },
  category: {
    fontSize: 12,
    color: Colors.light.accent,
    fontWeight: '500',
  },
});