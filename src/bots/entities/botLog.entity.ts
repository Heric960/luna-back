import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { LogLevel } from "../enums/logLevel.enum";
import { Bot } from "./bot.entity";

@Entity('bot_log')
export class BotLog {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    message: string;

    @Column({ type: 'enum', enum: LogLevel, default: LogLevel.INFO })
    level: LogLevel;

    @ManyToOne(() => Bot, (bot) => bot.logs, { onDelete: 'CASCADE' })
    bot: Bot;

    @CreateDateColumn()
    timestamp: Date;

}