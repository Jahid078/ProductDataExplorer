import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  source_id: string;

  @Column()
  title: string;

  @Column()
  price: string;

  @Column()
  currency: string;

  @Column()
  image_url: string;

  @Column({ unique: true })
  source_url: string;

  @Column({ type: 'timestamptz', nullable: true })
  last_scraped_at: Date;
}
