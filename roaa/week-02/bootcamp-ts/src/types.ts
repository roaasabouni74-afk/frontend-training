export interface ApiResponse<T> {
  data: T;
  error: string | null;
}

export interface AppState {
  title: string;
  count: number;
}

export interface AppProps {
  initialTitle?: string;
}