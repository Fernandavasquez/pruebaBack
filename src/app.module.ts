import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import * as Joi from '@hapi/joi';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './users/users.module';

@Module({
  imports: [ConfigModule.forRoot({
    envFilePath: '.env.local',
    validationSchema: Joi.object( {
      DB_HOST: Joi.string().required(),
      DB_PORT: Joi.number().default(5432),
      DB_NAME: Joi.string().required(),
      DB_USER: Joi.string().required(),
      DB_PASS: Joi.string().required(),
      MESSAGE: Joi.string().required(),
      JWT_SECRET: Joi.string().required(),

    })
  }),
    TypeOrmModule.forRoot({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: +process.env.DB_PORT,
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    autoLoadEntities: true,
    synchronize: false,
  }),
    UserModule ,],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
