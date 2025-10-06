import { Body, Controller, Get, Post, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { ContactService } from './contact.service';
import { Contactdto } from './dto/contact.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Contact')
@ApiBearerAuth()
@Controller('contact')
export class ContactController {
    constructor(private contactservice:ContactService){}
        @Post('/CreateQuery')
        @ApiOperation({ summary: 'Useres Query' })
        @ApiResponse({ status: 201, description: 'Query Added successfully' })
        @ApiResponse({ status: 400, description: 'Bad Request' })
        @UsePipes(ValidationPipe)
        async create(@Body() contact:Contactdto)
        {
           return this.contactservice.create(contact)
        }
    
        @Get()
        @UseGuards(AuthGuard('jwt'))
        @ApiOperation({ summary: 'Get Queries' })
        async enrolleduser()
        {
          return this.contactservice.getinfo()
        }
    
}
