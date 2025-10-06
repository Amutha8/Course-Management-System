import { Injectable, NotFoundException } from '@nestjs/common';
    
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Author } from '../authors/schemas/author.schema';
import { CreateAuthorDto } from '../authors/dto/createauthor.dto';
import { UpdateAuthorDto } from '../authors/dto/updateauthor.dto';

@Injectable()
export class AuthorsService {

  constructor(@InjectModel(Author.name) private authorModel: Model<Author>) {}

  async create(createAuthorDto: CreateAuthorDto): Promise<Author> {
    return this.authorModel.create(createAuthorDto);
  }

  async findAll(): Promise<Author[]> {
    return this.authorModel.find();
  }

  async findOne(courseId: string): Promise<Author> {
    const author = await this.authorModel.findOne({ courseId });
    if (!author) throw new NotFoundException('Author not found');
    return author;
  }

  async update(id: string, updateAuthorDto: UpdateAuthorDto): Promise<Author> {
    const updatedAuthor = await this.authorModel.findOneAndUpdate(
      { id },
      updateAuthorDto,
      { new: true, runValidators: true }
    );
    if (!updatedAuthor) throw new NotFoundException('Author not found');
    return updatedAuthor;
  }

  async delete(authorId: string): Promise<{ message: string }> {
    const deleted = await this.authorModel.deleteOne({ authorId });
    if (deleted.deletedCount === 0) throw new NotFoundException('Author not found');
    return { message: 'Author deleted successfully' };
  }
}


