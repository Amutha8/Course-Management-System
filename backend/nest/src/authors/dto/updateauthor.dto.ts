import { PartialType } from '@nestjs/mapped-types';
import { CreateAuthorDto } from './createauthor.dto';
export class UpdateAuthorDto extends PartialType(CreateAuthorDto) {}
