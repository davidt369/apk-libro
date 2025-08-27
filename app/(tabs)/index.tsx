import BookCard from '@/components/BookCard';
import EmptyState from '@/components/EmptyState';
import LoadingSpinner from '@/components/LoadingSpinner';
import RecommendationsSection from '@/components/RecommendationsSection';
import SearchBar from '@/components/SearchBar';
import Colors from '@/constants/colors';
import { getTrendingBooks, searchBooks } from '@/service/book-api';
import type { Book } from '@/types/book';
import { useQuery } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('');

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const { data: books = [], isLoading, error } = useQuery({
    queryKey: ['books', debouncedQuery],
    queryFn: () => searchBooks(debouncedQuery),
    enabled: debouncedQuery.length > 0,
  });

  const { data: trendingBooks = [], isLoading: isLoadingTrending } = useQuery({
    queryKey: ['trending-books'],
    queryFn: getTrendingBooks,
    staleTime: 1000 * 60 * 30, // 30 minutes
  });

  const handleClearSearch = () => {
    setSearchQuery('');
    setDebouncedQuery('');
  };

  const renderBook = ({ item }: { item: Book }) => (
    <BookCard book={item} />
  );

  const renderContent = () => {
    if (debouncedQuery.length === 0) {
      return (
        <ScrollView 
          style={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <RecommendationsSection 
            books={trendingBooks} 
            isLoading={isLoadingTrending}
          />
          <EmptyState
            icon="📚"
            title="Discover Books"
            description="Search for your favorite books, authors, or topics to get started"
          />
        </ScrollView>
      );
    }

    if (isLoading) {
      return <LoadingSpinner message="Searching books..." />;
    }

    if (error) {
      return (
        <EmptyState
          icon="⚠️"
          title="Something went wrong"
          description="Unable to search books. Please check your connection and try again."
        />
      );
    }

    if (books.length === 0) {
      return (
        <EmptyState
          icon="🔍"
          title="No books found"
          description={`No results found for "${debouncedQuery}". Try a different search term.`}
        />
      );
    }

    return (
      <FlatList
        data={books}
        renderItem={renderBook}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
   <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: 'Search Books' }} />
      
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onClear={handleClearSearch}
        placeholder="Search books, authors, topics..."
      />

      {debouncedQuery.length > 0 && books.length > 0 && (
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsText}>
            {books.length} result{books.length !== 1 ? 's' : ''} for "{debouncedQuery}"
          </Text>
        </View>
      )}

      {renderContent()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContainer: {
    flex: 1,
  },
  listContainer: {
    paddingBottom: 20,
  },
  resultsHeader: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  resultsText: {
    fontSize: 14,
    color: Colors.light.muted,
    fontWeight: '500',
  },
});