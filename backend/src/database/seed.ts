import { DataSource } from 'typeorm';
import { faker } from '@faker-js/faker';
import { Product } from '../products/product.entity';
import { User } from '../users/user.entity';
import { Post } from '../posts/post.entity';

const BATCH_SIZE = 1000;
const TOTAL_PRODUCTS = 100000;

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || 'assessment',
  password: process.env.DB_PASSWORD || 'assessment123',
  database: process.env.DB_NAME || 'legacy_app',
  entities: [Product, User, Post],
  synchronize: true,
});

async function seedUsers(userRepository: any): Promise<User[]> {
  console.log('Seeding users...');

  const users: Partial<User>[] = [
    {
      name: 'John Doe',
      email: 'john.doe@example.com',
      avatarUrl: 'https://i.pravatar.cc/150?u=john',
      bio: 'Senior Software Engineer with 10+ years of experience in full-stack development.',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      role: 'admin',
    },
    {
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      avatarUrl: 'https://i.pravatar.cc/150?u=jane',
      bio: 'Product Manager passionate about building great user experiences.',
      phone: '+1 (555) 987-6543',
      location: 'New York, NY',
      role: 'user',
    },
    {
      name: 'Bob Wilson',
      email: 'bob.wilson@example.com',
      avatarUrl: 'https://i.pravatar.cc/150?u=bob',
      bio: 'DevOps Engineer specializing in cloud infrastructure.',
      phone: '+1 (555) 456-7890',
      location: 'Austin, TX',
      role: 'user',
    },
  ];

  const savedUsers: User[] = [];
  for (const userData of users) {
    const user = userRepository.create(userData);
    savedUsers.push(await userRepository.save(user));
  }

  console.log(`Created ${savedUsers.length} users`);
  return savedUsers;
}

async function seedPosts(postRepository: any, users: User[]): Promise<void> {
  console.log('Seeding posts...');

  const posts: Partial<Post>[] = [
    {
      title: 'Getting Started with NestJS',
      content:
        'NestJS is a progressive Node.js framework for building efficient, reliable and scalable server-side applications. In this post, we will explore the basics of NestJS and how to get started with your first application.',
      authorId: users[0].id,
      isPublished: true,
    },
    {
      title: 'React Best Practices in 2024',
      content:
        'React continues to evolve, and with it, best practices change. This article covers the latest patterns and practices for building maintainable React applications.',
      authorId: users[1].id,
      isPublished: true,
    },
    {
      title: 'Database Optimization Tips',
      content:
        'Performance optimization is crucial for any application dealing with large datasets. Here are some tips for optimizing your database queries and improving response times.',
      authorId: users[0].id,
      isPublished: false,
    },
  ];

  for (const postData of posts) {
    const post = postRepository.create(postData);
    await postRepository.save(post);
  }

  console.log(`Created ${posts.length} posts`);
}

async function seedProducts(productRepository: any): Promise<void> {
  console.log(`Seeding ${TOTAL_PRODUCTS.toLocaleString()} products...`);
  console.log('This may take a few minutes...\n');

  const categories = [
    'Electronics',
    'Clothing',
    'Home & Garden',
    'Sports',
    'Books',
    'Toys',
    'Beauty',
    'Automotive',
    'Food & Grocery',
    'Health',
  ];

  const brands = [
    'TechCorp',
    'StyleMax',
    'HomeFirst',
    'SportsPro',
    'ReadMore',
    'PlayTime',
    'GlowUp',
    'AutoParts',
    'FreshGoods',
    'WellnessPlus',
    null,
  ];

  let totalSeeded = 0;

  for (let i = 0; i < TOTAL_PRODUCTS; i += BATCH_SIZE) {
    const batch: Partial<Product>[] = [];

    for (let j = 0; j < BATCH_SIZE && i + j < TOTAL_PRODUCTS; j++) {
      const productIndex = i + j;
      batch.push({
        name: faker.commerce.productName(),
        description: faker.commerce.productDescription(),
        price: parseFloat(faker.commerce.price({ min: 1, max: 1000 })),
        category: faker.helpers.arrayElement(categories),
        sku: `SKU-${String(productIndex + 1).padStart(8, '0')}`,
        stockQuantity: faker.number.int({ min: 0, max: 1000 }),
        imageUrl: faker.image.url(),
        brand: faker.helpers.arrayElement(brands),
        weight: `${faker.number.float({ min: 0.1, max: 50, fractionDigits: 2 })} kg`,
        dimensions: `${faker.number.int({ min: 5, max: 100 })}x${faker.number.int({ min: 5, max: 100 })}x${faker.number.int({ min: 5, max: 100 })} cm`,
        isActive: faker.datatype.boolean({ probability: 0.9 }),
      });
    }

    await productRepository.insert(batch);
    totalSeeded += batch.length;

    // Progress indicator
    const progress = ((totalSeeded / TOTAL_PRODUCTS) * 100).toFixed(1);
    process.stdout.write(
      `\rProgress: ${progress}% (${totalSeeded.toLocaleString()} / ${TOTAL_PRODUCTS.toLocaleString()} products)`,
    );
  }

  console.log('\n\nProduct seeding complete!');
}

async function main() {
  console.log('========================================');
  console.log('  Database Seeder - Technical Assessment');
  console.log('========================================\n');

  try {
    await AppDataSource.initialize();
    console.log('Database connection established\n');

    const userRepository = AppDataSource.getRepository(User);
    const postRepository = AppDataSource.getRepository(Post);
    const productRepository = AppDataSource.getRepository(Product);

    // Clear existing data
    console.log('Clearing existing data...');
    await postRepository.delete({});
    await userRepository.delete({});
    await productRepository.delete({});
    console.log('Existing data cleared\n');

    // Seed data
    const users = await seedUsers(userRepository);
    console.log('');
    await seedPosts(postRepository, users);
    console.log('');
    await seedProducts(productRepository);

    // Summary
    console.log('\n========================================');
    console.log('  Seeding Complete!');
    console.log('========================================');
    console.log(`  Users: ${await userRepository.count()}`);
    console.log(`  Posts: ${await postRepository.count()}`);
    console.log(`  Products: ${(await productRepository.count()).toLocaleString()}`);
    console.log('========================================\n');
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  } finally {
    await AppDataSource.destroy();
  }
}

main();
