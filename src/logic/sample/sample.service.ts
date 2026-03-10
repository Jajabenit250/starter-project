import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { _404 } from 'src/common/constants/error-constants';
import { PaginatedDto } from 'src/common/dtos/pagination.dto';
import { paginate } from 'src/common/utils/pagination.utils';
import { Sample } from 'src/database/entities/sample/sample.entity';
import { Repository } from 'typeorm';

import { SearchSampleRequestDto } from './dto/sample.dto';

/**
 * Service responsible for managing sample-related operations.
 */
@Injectable()
export class SampleService {
  constructor(
    @InjectRepository(Sample)
    private readonly sampleRepository: Repository<Sample>,
  ) {}

  /**
   * Get all samples with pagination.
   */
  async getAll(
    searchDto: SearchSampleRequestDto,
  ): Promise<PaginatedDto<Partial<Sample>>> {
    const { page, limit, search } = searchDto;

    const queryBuilder = this.sampleRepository.createQueryBuilder('sample');

    if (search) {
      queryBuilder.where(
        'sample.firstName ILIKE :search OR sample.lastName ILIKE :search OR sample.email ILIKE :search',
        { search: `%${search}%` },
      );
    }

    queryBuilder.orderBy('sample.createdAt', 'DESC');

    return paginate(queryBuilder, page, limit);
  }

  /**
   * Get a sample by ID.
   */
  async getById(id: string): Promise<Partial<Sample>> {
    const sample = await this.sampleRepository.findOne({ where: { id } });

    if (!sample) throw new NotFoundException(_404.NOT_FOUND);

    return sample;
  }
}
