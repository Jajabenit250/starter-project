import { ApiHideProperty } from '@nestjs/swagger';
import {
  CommonUserStatus,
  UserRole,
} from 'src/common/constants/enum-constants';
import { Column, Entity, Index } from 'typeorm';

import { CommonEntity } from '../common';

/**
 * Sample entity representing a user in the system.
 * Replace/rename this with your actual entity.
 *
 * @entity
 */
@Entity()
export class Sample extends CommonEntity {
  @Index()
  @Column({ nullable: true })
  firstName: string;

  @Index()
  @Column({ nullable: true })
  lastName: string;

  @Index()
  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({ type: 'enum', enum: UserRole, nullable: false })
  role: UserRole;

  @ApiHideProperty()
  @Column({ select: false, nullable: true })
  password: string;

  @Column({
    type: 'enum',
    enum: CommonUserStatus,
    default: CommonUserStatus.ACTIVATED,
  })
  status: CommonUserStatus;

  @Index()
  @Column({ type: 'jsonb', default: {}, nullable: true })
  metadata: any;
}
