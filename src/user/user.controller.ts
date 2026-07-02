import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService){}
    // GET/user    
    @Get()
    getUsers(@Query('name') name:string){
        
        return this.userService.findAllUsers(name);
        // if(name){
        //     return users.filter((user) => 
        //         user.name.toLowerCase().includes(name.toLowerCase())
        //     );
        //     }
        //     return users;
    }
    @Get(':id')
    getUserById(@Param('id') id: number){
        return this.userService.findOneUser(id);
    }

    @Post()
    createUser(@Body() CreateUserDto: CreateUserDto){
        return this.userService.createUser(CreateUserDto);
    }

    @Put(':id')
    updateUser(@Param('id') id: number, @Body() updateUserDto: UpdateUserDto){
        return this.userService.updateUser(id, updateUserDto);
    }

    @Delete(':id')
    deleteUser(@Param('id') id: number){
        return this.userService.deleteUser(id);
    }
}
