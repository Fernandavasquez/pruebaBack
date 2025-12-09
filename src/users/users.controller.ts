
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { query } from 'express';
import { UsersService } from './users.service';
import CreateUserDto from './dtos/create-user.dto';
import { ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import User from './entities/user.entity';
import { IsPublic } from 'src/common/is-public.decortator';


@ApiTags('users')
@Controller('users')

export class UsersController {
       constructor(
        private readonly usersService: UsersService) {}

    @Get()
    @IsPublic()
    findAll() {
        const records = this.usersService.findAll();
        return records;
    }

    @Get(':id')
    @IsPublic()
    findOne(@Param('id') id: number) {
       return this.usersService.findOne(id);
    }
    
    @Post()
    @IsPublic()
    @ApiCreatedResponse({description: 'Este endpoint sirve para crear nuevos usuarios', type: User,})
    create(@Body() body: CreateUserDto) {
        return this.usersService.create(body);
    }    

    @Patch(':id')
    update(@Param('id') id: number, @Body() body) {
        return this.usersService.update(+id, body);
    }

    @Delete(':id')

    @HttpCode(HttpStatus.NO_CONTENT)
    destroy(@Param('id') id: number) {
        return this.usersService.remove(id);
    }

    @Get('confirm-email')
    confirmEmail(): string {
        return 'This action returns confirm the email';
    }
   
}

