import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { v4 as uuidv4 } from 'uuid';
@Schema()
export class EnrollUser{
  @Prop({ default: uuidv4 })
  declare _id: string;
  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  email: string;

  @Prop() 
  courseid: string[];
}

export const EnrollUserSchema = SchemaFactory.createForClass(EnrollUser);
