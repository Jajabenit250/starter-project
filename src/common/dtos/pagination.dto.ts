import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsOptional, Min } from 'class-validator';

import {
  DEFAULT_NUMBER,
  PAGINATION_DEFAULT_PAGINATION,
} from '../constants/general-constants';

export class PaginationDto {
  @IsOptional()
  @ApiPropertyOptional({
    type: Number,
    default: PAGINATION_DEFAULT_PAGINATION.page,
  })
  @Min(PAGINATION_DEFAULT_PAGINATION.page)
  @Type(() => Number)
  page: number = 1;

  @IsOptional()
  @ApiPropertyOptional({
    type: Number,
    default: PAGINATION_DEFAULT_PAGINATION.limit,
  })
  @Min(PAGINATION_DEFAULT_PAGINATION.min_limit)
  @Type(() => Number)
  limit: number = 30;
}

export class PaginationMeta {
  @ApiProperty({ type: Number, default: DEFAULT_NUMBER })
  itemCount: number;

  @ApiProperty({ type: Number, default: DEFAULT_NUMBER })
  totalItems: number;

  @ApiProperty({ type: Number, default: DEFAULT_NUMBER })
  itemsPerPage: number;

  @ApiProperty({ type: Number, default: DEFAULT_NUMBER })
  totalPages: number;

  @ApiProperty({ type: Number, default: DEFAULT_NUMBER })
  currentPage: number;
}

export class PaginatedDto<TData> {
  meta: PaginationMeta;

  @ApiProperty({ type: () => Object, isArray: true })
  items: TData[];
}
