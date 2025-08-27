export interface Book {
  id: string;
  title: string;
  authors?: string[];
  description?: string;
  publishedDate?: string;
  pageCount?: number;
  categories?: string[];
  imageLinks?: {
    thumbnail?: string;
    smallThumbnail?: string;
  };
  industryIdentifiers?: Array<{
    type: string;
    identifier: string;
  }>;
  language?: string;
  publisher?: string;
  averageRating?: number;
  ratingsCount?: number;
}

export interface GoogleBooksResponse {
  items?: Array<{
    id: string;
    volumeInfo: Book;
  }>;
  totalItems: number;
}