import { IsBoolean, IsEnum, IsNotEmpty, IsString } from "class-validator";
import { ContactType } from "../enums/contactType.enum";


export class CreateContactDto {

    @IsString()
    @IsNotEmpty({ message: "O valor do contado deve estar no formato texto" })
    value: string;    

    @IsNotEmpty()
    @IsEnum(ContactType, { message: "O tipo de contato deve ser exclusivamente os seguintes: 'PRIMARY_EMAIL', 'SECONDARY_EMAIL', 'MOBILE_PHONE', 'LANDLINE', 'OTHER'." })
    type: ContactType;

    @IsBoolean({ message: "O contato deve ser especificado" })
    isPrimary: boolean;

    @IsString()
    @IsNotEmpty({ message: "A etiqueta de identificação deve ser preenchida." })
    label: string;
}