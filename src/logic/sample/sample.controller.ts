import { Controller, Get, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { _404, mapApiErrorCodes } from 'src/common/constants/error-constants';
import { Public } from 'src/common/decorators/public.decorator';
import { PaginatedDto } from 'src/common/dtos/pagination.dto';
import { ApiPaginatedResponse } from 'src/common/utils/pagination.utils';
import { Sample } from 'src/database/entities/sample/sample.entity';

import { SearchSampleRequestDto } from './dto/sample.dto';
import { SampleService } from './sample.service';

@ApiTags('Sample')
@Controller('sample')
export class SampleController {
  constructor(private readonly sampleService: SampleService) {}

  @Get('health')
  @Public()
  @ApiOperation({ summary: 'Public health check endpoint' })
  @ApiOkResponse({ description: 'Service is healthy' })
  healthCheck(): { message: string; status: string; timestamp: string } {
    return {
      message: 'Service is up and running',
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }

  @Get()
  @ApiBearerAuth()
  @ApiPaginatedResponse(Sample)
  @ApiOperation({ summary: 'Get paginated list of samples' })
  fetchAll(
    @Query() searchDto: SearchSampleRequestDto,
  ): Promise<PaginatedDto<Partial<Sample>>> {
    return this.sampleService.getAll(searchDto);
  }

  @Get(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get sample by ID' })
  @ApiNotFoundResponse(mapApiErrorCodes([_404.NOT_FOUND]))
  getById(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<Partial<Sample>> {
    return this.sampleService.getById(id);
  }
}
