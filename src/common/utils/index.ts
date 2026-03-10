import { PaginatedDto, PaginationMeta } from '../dtos/pagination.dto';

/**
 * Helper function to map API error codes for Swagger documentation.
 */
export const mapApiErrorCodes = (
  errors: Array<{ code: string; message: string }>,
) => ({
  description: errors.map((e) => `**${e.code}**: ${e.message}`).join('\n\n'),
});

/**
 * Manually paginate array results
 */
export const manuallyPaginateResults = <T>(
  items: T[],
  page: number,
  limit: number,
): PaginatedDto<T> => {
  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / limit);
  const offset = (page - 1) * limit;
  const paginatedItems = items.slice(offset, offset + limit);

  const meta: PaginationMeta = {
    currentPage: page,
    itemCount: paginatedItems.length,
    itemsPerPage: limit,
    totalItems,
    totalPages,
  };

  return {
    items: paginatedItems,
    meta,
  };
};
