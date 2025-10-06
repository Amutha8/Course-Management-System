import { Prop,Schema, SchemaFactory } from "@nestjs/mongoose";
import { v4 as uuidv4 } from 'uuid';
@Schema({
    timestamps:true
})
export class Contact{
    @Prop({ default: uuidv4 })
    declare _id: string;
   
    @Prop({ required: true, type: String })
    firstname:string

    @Prop({ required: true, type: String })
    email:string

    @Prop({ required: true, type: String })
    message:string

   
}

export const ContactSchema =SchemaFactory.createForClass(Contact)