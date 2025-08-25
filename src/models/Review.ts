import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Product } from './Product';
import { User } from './User';

@Entity()
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Product, product => product.reviews)
  product: Product;

  @ManyToOne(() => User, user => user.id)
  user: User;

  @Column('text')
  content: string;

  @Column('int')
  rating: number;

  @CreateDateColumn()
  reviewDate: Date;
}