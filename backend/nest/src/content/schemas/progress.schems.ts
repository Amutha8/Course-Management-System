import { Prop,Schema, SchemaFactory } from "@nestjs/mongoose";
import { v4 as uuidv4 } from 'uuid';
@Schema({
    timestamps:true
})
export class Progress{
    @Prop({ default: uuidv4 })
    declare _id: string;
    
    @Prop()
    courseid:string
   
    @Prop()
    firstcontent:string

    @Prop()
    secondcontent:string


    @Prop()
    thirdcontent:string

    @Prop()
    fourthcontent:string
    
    @Prop()
    fifthcontent:string

   
}

export const ProgressSchema =SchemaFactory.createForClass(Progress)