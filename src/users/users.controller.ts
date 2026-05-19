import { Controller, Get, Param } from '@nestjs/common';

@Controller('users')
export class UsersController {
  /*
    GET /users
    GET /users/:id
    POST /users
    PATCH /users/:id
    DELETE /users/:id
  */

  @Get()
  getUsers() {
    return ['a', 'b', 'c'];
  }

  @Get(':id')
  getUser(@Param('id') id: string) {
    return [`user-${id}`];
  }
}
