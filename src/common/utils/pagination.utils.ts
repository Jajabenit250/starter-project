import { applyDecorators, Type } from '@nestjs/common';
import { ApiExtraModels, ApiOkResponse, getSchemaPath } from '@nestjs/swagger';
import { QueryBuilder } from 'typeorm';

import { PaginatedDto, PaginationMeta } from '../dtos/pagination.dto';

export async function paginate<TData>(
  queryBuilder: QueryBuilder<TData>,
  page: number,
  limit: number,
): Promise<PaginatedDto<TData>> {
  const skip = (page - 1) * limit;
  const take = limit;

  const [items, totalItems] = await queryBuilder
    .select()
    .skip(skip)
    .take(take)
    .getManyAndCount();

  const totalPages = Math.ceil(totalItems / limit);
  const currentPage = page;
  const itemsPerPage = limit;
  const itemCount = items.length;

  const meta: PaginationMeta = {
    currentPage,
    itemCount,
    itemsPerPage,
    totalItems,
    totalPages,
  };

  return {
    items,
    meta,
  };
}

/**
 * This class will be used for Swagger documentation of the response that are paginated using the typeorm-paginate lib.
 * Simply add @ApiPaginatedResponse(Entity) to your controller and
 * @param model
 * @constructor
 */
export const ApiPaginatedResponse = <TModel extends Type<any>>(
  model: TModel,
): any => {
  return applyDecorators(
    ApiExtraModels(PaginationMeta),
    ApiExtraModels(PaginatedDto),
    ApiOkResponse({
      schema: {
        allOf: [
          { $ref: getSchemaPath(PaginatedDto) },
          {
            properties: {
              items: {
                type: 'array',
                items: { $ref: getSchemaPath(model) },
              },
              meta: { $ref: getSchemaPath(PaginationMeta) },
            },
          },
        ],
      },
    }),
  );
};
