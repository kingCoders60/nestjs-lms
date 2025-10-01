import {IsEmail, IsString,IsNotEmpty} from 'class-validator';

export class RegisterDto{
    @IsString()    //ye decorators rules type jaisa defie kar rahe hai..
    fname:string;

    @IsString()
    lname:string;

    @IsEmail()
    email:string;

    @IsString()
    password:string;
}