import { IsEmail, IsNotEmpty, IsString, Length } from "class-validator";


export class CreateUserDto {

    @IsString()
    @IsNotEmpty()
    @Length(2, 150, { message: 'É preciso do nome completo' })
    fullName: string;

    @IsString()
    @IsNotEmpty({ message: "É preciso um documento como 'CPF' ou 'CNPJ'." })
    @Length(11, 14, { message: "O CPF deve ter 11 digitos e o CNPJ deve ter 14 digitos" })
    cpf_cnpj: string;

    @IsEmail()
    @IsNotEmpty({ message: 'É preciso de um email.' })
    email: string;

    @IsString()
    @IsNotEmpty({ message: 'É preciso de um nome de usuário.' })
    @Length(10, 50, { message: 'O nome de usuário deve ter entre 10 a 50 caracteres.' })
    userName: string;

    @IsString()
    @IsNotEmpty({ message: 'É preciso de uma senha' })
    password: string;

    @IsString()
    @IsNotEmpty({ message: 'É preciso de uma confirmação de senha !' })
    passwordConfirm: string;

}
