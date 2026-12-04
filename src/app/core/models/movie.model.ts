export interface Movie {
  id: number;
  year: number;
  title: string;
  studios: string[];
  producers: string[];
  winner: boolean;
}

export interface MovieQuery {
  page: number;
  size: number;
  year?: number;
  winner?: boolean;
}
