import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { Authresolver } from './auth.resolver';
import { JwtStrategy } from './jwt/jwt.strategy';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: 'AllMartSecretKey',
      signOptions: { expiresIn: '30d' },
    }),
  ],
  providers: [AuthService, Authresolver, JwtStrategy],
})
export class AuthModule {}
