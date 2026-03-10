import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

import { PaginationDto } from '../../../common/dtos/pagination.dto';

/**
 * Data transfer object for searching samples.
 */
export class SearchSampleRequestDto extends PaginationDto {
  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ type: String })
  search?: string;
}
