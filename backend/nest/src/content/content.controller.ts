import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ProgressService } from './content.service';
import { Createprogressdto } from './dto/createContentDto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('content')  
@Controller('content')
export class ProgressController {

    constructor(private progressservice:ProgressService){}
        @Post('/PostContent')
        @ApiOperation({ summary: 'Create a new progress entry' })
        @ApiResponse({ status: 201, description: 'Content created successfully' })
        @ApiResponse({ status: 400, description: 'Bad Request' })
        async progresspost(@Body() progress:Createprogressdto)
        {
           return this.progressservice.Progresspost(progress)
        }
    
        @Get()
        @ApiOperation({ summary: 'Get all content entries' })
        async progressfind()
        {
          return this.progressservice.Progressfind()
        }

        @Get(':id')
        @ApiOperation({ summary: 'Get contents by course ID' })
        async getcourse(@Param('id') id:string)
        {
               return this.progressservice.findById(id)
        }
    
}


