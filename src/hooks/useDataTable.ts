import { useMemo, useState } from "react";

export type SortDirection = "asc" | "desc";

interface UseDataTableOptions<T> {
  data: T[];
  searchQuery: string;
  searchFields: Array<(row: T) => string | number | boolean | null | undefined>;
  filterFn?: (row: T) => boolean;
  sortKey: string;
  sortDirection: SortDirection;
  sortMap: Record<string, (row: T) => string | number>;
  pageSize?: number;
}

export function useDataTable<T>({
  data,
  searchQuery,
  searchFields,
  filterFn,
  sortKey,
  sortDirection,
  sortMap,
  pageSize = 5,
}: UseDataTableOptions<T>) {
  const [page, setPage] = useState(1);

  const processedData = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    const searched = data.filter((row) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        searchFields.some((field) =>
          String(field(row) ?? "")
            .toLowerCase()
            .includes(normalizedSearch),
        );

      const matchesFilter = filterFn ? filterFn(row) : true;
      return matchesSearch && matchesFilter;
    });

    const accessor = sortMap[sortKey];
    const sorted = [...searched].sort((left, right) => {
      const leftValue = accessor(left);
      const rightValue = accessor(right);

      if (leftValue < rightValue) {
        return sortDirection === "asc" ? -1 : 1;
      }

      if (leftValue > rightValue) {
        return sortDirection === "asc" ? 1 : -1;
      }

      return 0;
    });

    return sorted;
  }, [data, filterFn, searchFields, searchQuery, sortDirection, sortKey, sortMap]);

  const totalPages = Math.max(1, Math.ceil(processedData.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedData = processedData.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  );

  const toggleSort = (nextKey: string) => {
    setPage(1);
    return nextKey;
  };

  return {
    data: paginatedData,
    totalItems: processedData.length,
    totalPages,
    page: safePage,
    setPage,
    toggleSort,
    pageSize,
  };
}
