import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { BotStatus } from "../enums/botStatus.enum";
import { User } from "src/users/entities/user.entity";
import { BotType } from "../enums/botType.enum";
import { BotLog } from "./botLog.entity";

@Entity('bots')
export class Bot {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 50, nullable: false, unique: true })
    title: string;

    @Column({ type: 'text', nullable: false })
    description: string;

    @Column({ type: 'jsonb', nullable: true })
    configuration: any;

    @Column({ type: 'enum', enum: BotStatus, default: BotStatus.INACTIVE })
    status: BotStatus;

    @Column({ type: 'enum', enum: BotType, default: BotType.SELLER })
    type: BotType;

    @ManyToOne(() => User, (user) => user.bots)
    owner: User

    @OneToMany(() => BotLog, (log) => log.bot)
    logs: BotLog[]; 

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @DeleteDateColumn()
    deletedAt: Date;
}
