import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Navigation } from './navigation.entity';

@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Navigation)
  navigation: Navigation;

  @Column({ nullable: true })
  parent_id: number;

  @Column()
  title: string;

  @Column({ unique: true })
  slug: string;

  @Column({ default: 0 })
  product_count: number;

  @Column({ type: 'timestamptz', nullable: true })
  last_scraped_at: Date;
}
