export interface PaginationResponse {
  currentPage: number;

  limit: number;

  totalRecords: number;

  totalPages: number;

  hasNextPage: boolean;

  hasPreviousPage: boolean;
}
