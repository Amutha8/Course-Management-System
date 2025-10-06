import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
@Schema({
  timestamps:true
})
export class Author extends Document {
  @Prop({ default: uuidv4 })
  declare _id: string;
  
  @Prop()
    image:string
  @Prop({ required: true })
  courseId: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  bio: string;

  @Prop([String])
  expertise: string[];

 
  @Prop( String)
  social:string

  }

export const AuthorSchema = SchemaFactory.createForClass(Author);
