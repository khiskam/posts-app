import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { validate } from './api-config/env.validation';
import { ApiConfigService } from './api-config/api-config.service';
import { ApiConfigModule } from './api-config/api-config.module';
import { DatabaseModule } from './database/database.module';
import { PostsModule } from './posts/posts.module';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { DATABASE_CONNECTION } from './database/database.constant';
import { openAPI } from 'better-auth/plugins';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: `.env.${process.env.APP_MODE}`,
      validate,
      isGlobal: true,
    }),
    ApiConfigModule,
    AuthModule.forRootAsync({
      imports: [DatabaseModule, ApiConfigModule],
      useFactory: (
        database: NodePgDatabase,
        configService: ApiConfigService,
      ) => ({
        auth: betterAuth({
          database: drizzleAdapter(database, {
            provider: 'pg',
          }),
          emailAndPassword: {
            enabled: true,
          },
          trustedOrigins: configService.getClientOrigins().split(','),
          basePath: '/auth',
          plugins: [openAPI({})],
        }),
      }),
      inject: [DATABASE_CONNECTION, ApiConfigService],
    }),
    PostsModule,
  ],
  controllers: [],
  providers: [ConfigService],
})
export class AppModule {}
