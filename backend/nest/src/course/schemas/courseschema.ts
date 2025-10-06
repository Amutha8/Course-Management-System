import { Prop,Schema, SchemaFactory } from "@nestjs/mongoose";
import { v4 as uuidv4 } from 'uuid';
@Schema({
    timestamps:true
})
export class Course{
    @Prop({ default: uuidv4 })
    declare _id: string;
    
    @Prop()
    image:string

    @Prop()
    title:string


    @Prop()
    author:string

    @Prop()
    description:string
    
    @Prop()
    price:number
}

export const CourseSchema =SchemaFactory.createForClass(Course)