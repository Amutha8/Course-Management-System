import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { Author } from '../authors/schemas/author.schema';
import { CreateAuthorDto } from '../authors/dto/createauthor.dto';
import { UpdateAuthorDto } from '../authors/dto/updateauthor.dto';
import { AuthorsService } from './authors.service';

@Controller('author')
export class AuthorsController {
  constructor(private readonly authorService:AuthorsService) {}

  @Post('/postAuthor')
  async create(@Body() createAuthorDto: CreateAuthorDto) {
    return this.authorService.create(createAuthorDto);
  }

  @Get()
  async findAll() {
    return this.authorService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.authorService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateAuthorDto: UpdateAuthorDto) {
    return this.authorService.update(id, updateAuthorDto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.authorService.delete(id);
  }
}
