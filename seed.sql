-- seed.sql (sample)
INSERT INTO navigation (id, title, slug, last_scraped_at) VALUES (1,'Books','books',now());
INSERT INTO category (id, navigation_id, parent_id, title, slug, product_count, last_scraped_at) VALUES (1,1,NULL,'Children''s Books','childrens-books',10,now());
INSERT INTO product (id, source_id, title, price, currency, image_url, source_url, last_scraped_at) VALUES (1,'WOB-123','Sample Book Title','299','INR','/images/sample.jpg','https://www.worldofbooks.com/sample-product',now());
