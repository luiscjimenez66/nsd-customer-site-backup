export interface PaginationResult<T> {
    results: T[];
    currentPage: number;
    pageSize: number;
    pageCount: number;
    totalRowCount: number;
}