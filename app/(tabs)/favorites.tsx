import BookCard from '@/components/BookCard';
import EmptyState from '@/components/EmptyState';
import LoadingSpinner from '@/components/LoadingSpinner';
import Colors from '@/constants/colors';
import { useFavorites } from '@/hooks/favorites-store';
import type { Book } from '@/types/book';
import { Stack } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FavoritesScreen() {
  const { favorites, isLoading } = useFavorites();

  const renderBook = ({ item }: { item: Book }) => (
    <BookCard book={item} />
  );

  if (isLoading) {
    return <LoadingSpinner message="Loading favorites..." />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: 'My Favorites' }} />
      {favorites.length === 0 ? (
        <EmptyState
          icon="❤️"
          title="No favorites yet"
          description="Books you mark as favorites will appear here. Start exploring to build your collection!"
        />
      ) : (
        <FlatList
          data={favorites}
          renderItem={renderBook}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  listContainer: {
    paddingBottom: 20,
  },
});