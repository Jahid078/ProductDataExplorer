import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from 'typeorm';

@Entity()
export class ProductDetail {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  product_id: number;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'json', nullable: true })
  specs: any;

  @Column({ type: 'float', nullable: true })
  ratings_avg: number;

  @Column({ type: 'int', nullable: true })
  reviews_count: number;
}
