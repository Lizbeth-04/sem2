import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from '../user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';


@Module({
  imports: [UserModule, 
  PassportModule,
  JwtModule.register({
    secret: 'jwt_secret_key',
    signOptions: { expiresIn: '60m' },
  }),
],
  providers: [AuthService],
  controllers: [AuthController]
})
export class AuthModule {}
