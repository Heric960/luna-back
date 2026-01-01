import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProfileRoles } from "../enums/profileRoles.enum";
import { User } from "./user.entity";
import { UserType } from "../enums/userType.enum";

@Entity('user_profile')
export class Profile {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    userName: string;

    @Column()
    fullName: string;

    @Column({ unique: true, length: 14 })
    cpf_cnpj: string;

    @Column({ type: 'enum', enum: ProfileRoles, default: ProfileRoles.MEMBER })
    internalRole: ProfileRoles;

    @Column({ type: 'enum', enum: UserType, default: UserType.INDIVIDUAL })
    userType: UserType

    @OneToOne(() => User, user => user.profile )
    @JoinColumn()
    user: User;

}