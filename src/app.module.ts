import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
@Module({
  imports: [
  TypeOrmModule.forRoot({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'Lizbeth.1.',                                                                                                                                                                                                                                                                                                                                                                                                                   
    database: 'sem2',
    autoLoadEntities: true,
    synchronize: true,
  }),
  UserModule
, AuthModule],
})
export class AppModule {}
