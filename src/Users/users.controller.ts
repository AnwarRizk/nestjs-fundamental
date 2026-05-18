import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { UserEntity } from './user.entity';

@Controller('users')
export class UsersController {
  private users: UserEntity[] = [];

  @Get()
  find(): UserEntity[] {
    return this.users;
  }

  @Get(':id')
  findOne(@Param('id') id: string): UserEntity {
    return this.users.find((user) => user.id === id);
  }

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    const id = String(this.users.length + 1);
    const user = { ...createUserDto, id };
    this.users.push(user);
    return user;
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    // 1) Find the user index in the array
    const index = this.users.findIndex((user) => user.id === id);

    // 2) If the user is not found, return null or throw an exception
    if (index === -1) {
      return null; // or throw new NotFoundException('User not found');
    }

    // 3) Update the user with the new data
    this.users[index] = { ...this.users[index], ...updateUserDto };

    return this.users[index];
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id') id: string) {
    this.users = this.users.filter((user) => user.id !== id);
  }
}
