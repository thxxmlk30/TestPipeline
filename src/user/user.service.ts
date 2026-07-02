import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
    
    findAllUsers(name: string) {
        const users = [
            {id: 1, name: 'John Doe'},
            {id: 2, name: 'Adrien'}
        ];

        if(name){
            return users.filter((user) => 
                user.name.toLowerCase().includes(name.toLowerCase())
            );
        }
        return users;
    }

    findOneUser(id:number){
        const users = [
            {id: 1, name: 'John Doe'},
            {id: 2, name: 'Adrien'}
        ];
        return users.find((user) => user.id === id);
    }

    createUser(dto : CreateUserDto){
        return { data: dto, message: `User created successfully!` }
    }

    updateUser(id:number, dto: UpdateUserDto){
        return {
            data: {id, ...dto },
            message: `User updated successfully!`
        }
    }
    deleteUser(id:number){
        return { message: `User deleted successfully!` }
    }
}
