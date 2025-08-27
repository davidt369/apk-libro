import Colors from '@/constants/colors';
import type { Book } from '@/types/book';
import { router } from 'expo-router';
import { BookOpen, Star, TrendingUp } from 'lucide-react-native';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface RecommendationsSectionProps {
  books: Book[];
  isLoading?: boolean;
}

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, icon, color }) => (
  <View style={[styles.statCard, { borderLeftColor: color }]}>
    <View style={styles.statHeader}>
      <Text style={styles.statTitle}>{title}</Text>
      <View>{icon}</View>
    </View>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statSubtitle}>{subtitle}</Text>
  </View>
);

const RecommendationsSection: React.FC<RecommendationsSectionProps> = ({ books, isLoading }) => {
  const handleBookPress = (bookId: string) => {
    router.push(`/book/${bookId}`);
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>📈 Trending Now</Text>
          </View>
          <Text style={styles.title}>Popular Books</Text>
          <Text style={styles.subtitle}>Discover what readers are loving right now</Text>
        </View>
        
        <View style={styles.statsContainer}>
          {[1, 2, 3].map((_, index) => (
            <View key={index} style={[styles.statCard, styles.loadingCard]}>
              <View style={styles.loadingPlaceholder} />
            </View>
          ))}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>📈 Trending Now</Text>
        </View>
        <Text style={styles.title}>Popular Books</Text>
        <Text style={styles.subtitle}>Discover what readers are loving right now</Text>
      </View>
      
      <View style={styles.statsContainer}>
        <StatCard
          title="Fiction Bestsellers"
          value="+45%"
          subtitle="Weekly Growth"
          icon={<TrendingUp size={16} color={Colors.light.tint} />}
          color={Colors.light.tint}
        />
        <StatCard
          title="Reader Favorites"
          value="4.8⭐"
          subtitle="Average Rating"
          icon={<Star size={16} color="#F59E0B" />}
          color="#F59E0B"
        />
        <StatCard
          title="New Releases"
          value="120+"
          subtitle="This Month"
          icon={<BookOpen size={16} color="#10B981" />}
          color="#10B981"
        />
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.booksScrollContainer}
        style={styles.booksScroll}
      >
        {books.map((book) => (
          <TouchableOpacity
            key={book.id}
            style={styles.bookCard}
            onPress={() => handleBookPress(book.id)}
            activeOpacity={0.7}
          >
            <View style={styles.bookImageContainer}>
              {book.imageLinks?.thumbnail ? (
                <Image
                  source={{ uri: book.imageLinks.thumbnail.replace('http:', 'https:') }}
                  style={styles.bookImage}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.placeholderImage}>
                  <BookOpen size={24} color={Colors.light.muted} />
                </View>
              )}
            </View>
            <View style={styles.bookInfo}>
              <Text style={styles.bookTitle} numberOfLines={2}>
                {book.title}
              </Text>
              <Text style={styles.bookAuthor} numberOfLines={1}>
                {book.authors?.[0] || 'Unknown Author'}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 24,
    backgroundColor: Colors.light.background,
  },
  header: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.light.tint,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.muted,
    lineHeight: 22,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 3,
  },
  loadingCard: {
    borderLeftColor: Colors.light.border,
  },
  loadingPlaceholder: {
    height: 60,
    backgroundColor: Colors.light.border,
    borderRadius: 8,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statTitle: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statSubtitle: {
    fontSize: 11,
    color: '#6B7280',
  },
  booksScroll: {
    paddingLeft: 16,
  },
  booksScrollContainer: {
    paddingRight: 16,
  },
  bookCard: {
    width: 140,
    marginRight: 16,
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  bookImageContainer: {
    width: '100%',
    height: 160,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
  },
  bookImage: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.light.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookInfo: {
    flex: 1,
  },
  bookTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: 4,
    lineHeight: 18,
  },
  bookAuthor: {
    fontSize: 12,
    color: Colors.light.muted,
  },
});

export default RecommendationsSection;