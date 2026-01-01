import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Unique, DeleteDateColumn, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { ContactType } from "../enums/contactType.enum";
import { User } from "./user.entity";

@Entity('user_contact')
@Unique([ 'user', 'type' ])
export class Contact {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    value: string;

    @Column({ type: 'enum', enum: ContactType, nullable: false })
    type: ContactType;

    @Column({ default: false })
    isPrimary: boolean;

    @Column({ default: true })
    isVerified: boolean;

    @Column({ nullable: true })
    label: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @DeleteDateColumn()
    deletedAt: Date;

    @ManyToOne(() => User, user => user.contacts )
    user: User;
}