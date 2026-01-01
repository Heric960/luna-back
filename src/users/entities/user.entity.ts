import { Column, CreateDateColumn, Entity, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn, JoinColumn, OneToMany, DeleteDateColumn } from "typeorm";
import { Profile } from "./profile.entity";
import { Contact } from "./contact.entity";
import { Bot } from "src/bots/entities/bot.entity";

@Entity('user_sys')
export class User {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    email: string;

    @Column({ select: false })
    passwordHash: string;

    @Column({ default: true })
    isActive: boolean;

    @CreateDateColumn()
    createAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @DeleteDateColumn()
    deletedAt: Date;

    @OneToOne(() => Profile, profile => profile.user)
    @JoinColumn()
    profile: Profile;

    @OneToMany(() => Contact, contact => contact.user)
    contacts: Contact[];

    @OneToMany(() => Bot, (bot) => bot.owner)
    bots: Bot[];

}
