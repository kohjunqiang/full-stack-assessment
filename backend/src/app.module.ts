import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsModule } from './products/products.module';
import { PostsModule } from './posts/posts.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 5432,
      username: process.env.DB_USER || 'assessment',
      password: process.env.DB_PASSWORD || 'assessment123',
      database: process.env.DB_NAME || 'legacy_app',
      autoLoadEntities: true,
      synchronize: true, // Note: Don't use in production!
    }),
    ProductsModule,
    PostsModule,
    UsersModule,
  ],
})
export class AppModule {}
