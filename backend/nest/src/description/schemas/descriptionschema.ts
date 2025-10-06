import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { v4 as uuidv4 } from 'uuid';
@Schema()
export class Description {
  @Prop({ default: uuidv4 })
  declare _id: string;
  @Prop({ required: true })
  courseId: string;

  @Prop({ type: [String] }) 
  learningPoints: string[];

  @Prop({ type: [String] })
  description: string[];
}

export const DescriptionSchema = SchemaFactory.createForClass(Description);
