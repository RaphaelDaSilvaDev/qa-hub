import { SetMetadata } from '@nestjs/common';
import { Roles as RoleEnum } from '@prisma/client';

export const Roles = (...roles: RoleEnum[]) => SetMetadata('roles', roles);
