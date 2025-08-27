import type { Book, GoogleBooksResponse } from '@/types/book';

const GOOGLE_BOOKS_API = 'https://www.googleapis.com/books/v1/volumes';

export async function searchBooks(query: string): Promise<Book[]> {
  if (!query.trim()) return [];
  
  try {
    const response = await fetch(
      `${GOOGLE_BOOKS_API}?q=${encodeURIComponent(query)}&maxResults=20&printType=books`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch books');
    }
    
    const data: GoogleBooksResponse = await response.json();
    
    return data.items?.map(item => ({
      ...item.volumeInfo,
      id: item.id,
    })) || [];
  } catch (error) {
    console.error('Error searching books:', error);
    throw error;
  }
}

export async function getBookDetails(bookId: string): Promise<Book | null> {
  try {
    const response = await fetch(`${GOOGLE_BOOKS_API}/${bookId}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch book details');
    }
    
    const data = await response.json();
    
    return {
      ...data.volumeInfo,
      id: data.id,
    };
  } catch (error) {
    console.error('Error fetching book details:', error);
    throw error;
  }
}

export async function getTrendingBooks(): Promise<Book[]> {
  try {
    const trendingQueries = [
      'bestseller fiction 2024',
      'popular science books',
      'trending mystery novels'
    ];
    
    const randomQuery = trendingQueries[Math.floor(Math.random() * trendingQueries.length)];
    
    const response = await fetch(
      `${GOOGLE_BOOKS_API}?q=${encodeURIComponent(randomQuery)}&maxResults=6&orderBy=relevance&printType=books`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch trending books');
    }
    
    const data: GoogleBooksResponse = await response.json();
    
    return data.items?.map(item => ({
      ...item.volumeInfo,
      id: item.id,
    })) || [];
  } catch (error) {
    console.error('Error fetching trending books:', error);
    return [];
  }
}