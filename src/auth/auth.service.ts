import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import bcrypt from 'bcrypt';
@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService){}
    async registerUser(registerUserDto:RegisterDto){
        console.log('registerDto',registerUserDto);
        const saltRounds =10;
        const hash=await bcrypt.hash(registerUserDto.password,saltRounds);
        //1)logic chesk if user is exit..
        //2)hash the password
        //3)store the user into db
        //4)generate jwt tocken
        //5)send token in reposne

        const user =  await this.userService.createUser({...registerUserDto,password:hash});
        // console.log('user',user);
        return user;
    }
}
