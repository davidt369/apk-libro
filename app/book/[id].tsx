import EmptyState from '@/components/EmptyState';
import LoadingSpinner from '@/components/LoadingSpinner';
import Colors from '@/constants/colors';
import { useFavorites } from '@/hooks/favorites-store';
import { getBookDetails } from '@/service/book-api';
import { useQuery } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { Stack, useLocalSearchParams } from 'expo-router';
import { BookOpen, Calendar, Globe, Heart, Star } from 'lucide-react-native';
import React from 'react';
import {
  Dimensions,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

export default function BookDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();

  const { data: book, isLoading, error } = useQuery({
    queryKey: ['book', id],
    queryFn: () => getBookDetails(id!),
    enabled: !!id,
  });

  const handleFavoriteToggle = async () => {
    if (!book) return;

    if (Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    if (isFavorite(book.id)) {
      removeFromFavorites(book.id);
    } else {
      addToFavorites(book);
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Loading book details..." />;
  }

  if (error || !book) {
    return (
      <EmptyState
        icon="📖"
        title="Book not found"
        description="Unable to load book details. Please try again."
      />
    );
  }

  const authors = book.authors?.join(', ') || 'Unknown Author';
  const imageUrl = book.imageLinks?.thumbnail?.replace('http:', 'https:') || 
                   book.imageLinks?.smallThumbnail?.replace('http:', 'https:');
  const isBookFavorite = isFavorite(book.id);

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{ 
          title: book.title,
          headerRight: () => (
            <TouchableOpacity 
              onPress={handleFavoriteToggle}
              style={styles.favoriteButton}
              testID="favorite-button"
            >
              <Heart 
                size={24} 
                color={isBookFavorite ? Colors.light.accent : Colors.light.muted}
                fill={isBookFavorite ? Colors.light.accent : 'transparent'}
              />
            </TouchableOpacity>
          ),
        }} 
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.imageContainer}>
            {imageUrl ? (
              <Image source={{ uri: imageUrl }} style={styles.bookImage} resizeMode="cover" />
            ) : (
              <View style={styles.placeholderImage}>
                <Text style={styles.placeholderText}>📚</Text>
              </View>
            )}
          </View>
          
          <View style={styles.headerInfo}>
            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.authors}>{authors}</Text>
            
            {book.averageRating && (
              <View style={styles.ratingContainer}>
                <Star size={16} color={Colors.light.accent} fill={Colors.light.accent} />
                <Text style={styles.rating}>
                  {book.averageRating.toFixed(1)}
                </Text>
                {book.ratingsCount && (
                  <Text style={styles.ratingsCount}>
                    ({book.ratingsCount} reviews)
                  </Text>
                )}
              </View>
            )}
          </View>
        </View>

        <View style={styles.details}>
          {book.publishedDate && (
            <View style={styles.detailRow}>
              <Calendar size={20} color={Colors.light.tint} />
              <Text style={styles.detailText}>
                Published: {new Date(book.publishedDate).getFullYear()}
              </Text>
            </View>
          )}

          {book.pageCount && (
            <View style={styles.detailRow}>
              <BookOpen size={20} color={Colors.light.tint} />
              <Text style={styles.detailText}>
                {book.pageCount} pages
              </Text>
            </View>
          )}

          {book.language && (
            <View style={styles.detailRow}>
              <Globe size={20} color={Colors.light.tint} />
              <Text style={styles.detailText}>
                Language: {book.language.toUpperCase()}
              </Text>
            </View>
          )}

          {book.publisher && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Publisher:</Text>
              <Text style={styles.detailValue}>{book.publisher}</Text>
            </View>
          )}

          {book.categories && book.categories.length > 0 && (
            <View style={styles.categoriesContainer}>
              <Text style={styles.sectionTitle}>Categories</Text>
              <View style={styles.categories}>
                {book.categories.map((category, index) => (
                  <View key={index} style={styles.categoryTag}>
                    <Text style={styles.categoryText}>{category}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {book.description && (
            <View style={styles.descriptionContainer}>
              <Text style={styles.sectionTitle}>Description</Text>
              <Text style={styles.description}>
                {book.description.replace(/<[^>]*>/g, '')}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollView: {
    flex: 1,
  },
  favoriteButton: {
    padding: 8,
    marginRight: 8,
  },
  header: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: Colors.light.card,
  },
  imageContainer: {
    width: 120,
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  bookImage: {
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
    fontSize: 40,
  },
  headerInfo: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 8,
    lineHeight: 26,
  },
  authors: {
    fontSize: 16,
    color: Colors.light.tint,
    marginBottom: 12,
    fontWeight: '500',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  rating: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginLeft: 4,
  },
  ratingsCount: {
    fontSize: 14,
    color: Colors.light.muted,
    marginLeft: 8,
  },
  details: {
    padding: 20,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailText: {
    fontSize: 16,
    color: Colors.light.text,
    marginLeft: 12,
  },
  detailLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginRight: 8,
  },
  detailValue: {
    fontSize: 16,
    color: Colors.light.muted,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 12,
    marginTop: 8,
  },
  categoriesContainer: {
    marginTop: 16,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryTag: {
    backgroundColor: Colors.light.secondary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.light.accent,
  },
  categoryText: {
    fontSize: 14,
    color: Colors.light.tint,
    fontWeight: '500',
  },
  descriptionContainer: {
    marginTop: 16,
  },
  description: {
    fontSize: 16,
    color: Colors.light.text,
    lineHeight: 24,
    textAlign: 'justify',
  },
});