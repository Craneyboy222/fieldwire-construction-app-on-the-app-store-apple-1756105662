import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { User } from './User';
import { Product } from './Product';

@Entity()
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, user => user.orders)
  user: User;

  @OneToMany(() => Product, product => product.id)
  products: Product[];

  @Column('decimal')
  totalAmount: number;

  @CreateDateColumn()
  orderDate: Date;
}