import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
} from 'typeorm';

@Entity('users')
export class User {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    resetToken: string | null;

    @Column({ type: 'datetime', nullable: true })
    resetTokenExpiry: Date | null;

}