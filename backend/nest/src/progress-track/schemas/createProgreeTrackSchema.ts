import { Prop,Schema, SchemaFactory } from "@nestjs/mongoose";
import { ApiProperty } from '@nestjs/swagger';
import { v4 as uuidv4 } from 'uuid';
@Schema({
    timestamps:true
})
export class ProgressTrack{
    @Prop({ default: uuidv4 })
    declare _id: string;

    @Prop()
    courseid:string

    @Prop()
    userId:string
    
    @Prop()
    progressValue:number
   

   
}

export const ProgressTrackSchema =SchemaFactory.createForClass(ProgressTrack)