import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Roles } from 'src/security/decorators/roles.decorator';
import { ProfileRoles } from './enums/profileRoles.enum';
import { CreateContactDto } from './dto/create-contact.dto';
import { ContactType } from './enums/contactType.enum';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Roles(ProfileRoles.MANAGER)
  async findAll() {
    return await this.usersService.findAllUsers();
  }

  @Get(':id')
  @Roles(ProfileRoles.MANAGER)
  async findOne(@Param('id') id: number) {
    return await this.usersService.findOneUser(+id);
  }

  @Patch(':id')
  @Roles(ProfileRoles.MANAGER)
  async update(@Param('id') id: number, @Body() updateUserDto: UpdateUserDto) {
    return await this.usersService.updateUser(+id, updateUserDto);
  }

  @Delete(':id')
  @Roles(ProfileRoles.MANAGER)
  async remove(@Param('id') id: number) {
    return await this.usersService.removeUser(+id);
  }

  @Patch(':id/recover')
  @Roles(ProfileRoles.MANAGER)
  async recover(@Param('id') id: number) {
    return await this.usersService.restoreUser(id);
  }

  @Get(':id/contacts')
  @Roles(ProfileRoles.MANAGER, ProfileRoles.MEMBER) 
  async findAllContactsByUser(@Param('id', ParseIntPipe) id: number) {
    return await this.usersService.findAllContactsByUser(id);
  }

  @Post(':id/contact/create')
  @Roles(ProfileRoles.MANAGER, ProfileRoles.MEMBER)
  async createContact(@Param('id', ParseIntPipe) id: number, @Body() createContact: CreateContactDto) {
    return await this.usersService.createContact(id, createContact);
  }
  
  @Get(':id/contacts-type')
  @Roles(ProfileRoles.MANAGER, ProfileRoles.MEMBER)
  async findContactByType(
    @Param('id', ParseIntPipe) id: number, 
    @Query('type') contactType: ContactType 
  ) {
    return await this.usersService.findContactByType(id, contactType);
  }

  @Get(':id/contact/:contactId')
  @Roles(ProfileRoles.MANAGER, ProfileRoles.MEMBER)
  async findOneContact(
    @Param('id', ParseIntPipe) id: number, 
    @Param('contactId', ParseIntPipe) contactId: number
  ) {
    return await this.usersService.findOneContact(id, contactId);
  }

  @Delete(':id/contact/:contactId')
  @Roles(ProfileRoles.MANAGER, ProfileRoles.MEMBER)
  async removeContact(
    @Param('id', ParseIntPipe) id: number, 
    @Param('contactId', ParseIntPipe) contactId: number
  ) {
    return await this.usersService.removeContact(id, contactId);
  }
}
