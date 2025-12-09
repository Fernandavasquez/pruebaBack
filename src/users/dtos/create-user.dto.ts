import {IsEmail, IsNumber, IsNotEmpty, Min, IsOptional, IsString, IsUrl, MaxLength, MinLength, IsPositive} from 'class-validator';

export default class CreateUserDto {
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    @IsNotEmpty({ message: 'El nombre no debe estar vacío' })
    name: string;
    
    @IsString()
    @IsEmail()
    @IsNotEmpty({ message: 'El correo no debe estar vacío' })
    email: string;
    
    @IsNumber()
    @IsNotEmpty({ message: 'La edad no debe estar vacío' })
    edad: number;
   
   

}
