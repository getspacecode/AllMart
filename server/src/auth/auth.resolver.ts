import { Args, Context, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import {
  Signup,
  ResetPassword,
  Signin,
  EditProfile,
  ChangePassword,
} from '../graphql';
import { UseGuards } from '@nestjs/common';
import { JwtGuard } from './jwt/jwt.guard';
import { CurrentUser } from './jwt/current-user.decorator';
import type { Request, Response } from 'express';
import { JwtService } from '@nestjs/jwt';

@Resolver()
export class Authresolver {
  constructor(
    private readonly auth: AuthService,
    private readonly jwt: JwtService,
  ) {}

  @Mutation('signin')
  async signin(
    @Args('input') input: Signin,
    @Context() ctx: { res: Response; req: Request },
  ) {
    const user = await this.auth.signin(input);
    const token = await this.jwt.sign({
      email: user.email,
      userId: user.userId,
      username: user.username,
      id: user.id,
      createdAt: user.createdAt,
    });

    ctx.res.cookie('access_token', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 60 * 60 * 1000,
    });

    return {
      accessToken: token,
      user: {
        ...user,
        links: user.links ?? [],
      },
    };
  }

  @Mutation('signup')
  async signup(
    @Args('input') input: Signup,
    @Context() ctx: { res: Response; req: Request },
  ) {
    const user = await this.auth.signup(input);
    const token = await this.jwt.sign({
      email: user.email,
      userId: user.userId,
      username: user.username,
      id: user.id,
      createdAt: user.createdAt,
    });

    ctx.res.cookie('access_token', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 60 * 60 * 1000,
    });

    return {
      accessToken: token,
      user: {
        ...user,
        links: user.links ?? [],
      },
    };
  }

  @Query('user')
  @UseGuards(JwtGuard)
  getUser(@CurrentUser() user: { id: string }) {
    return this.auth.getUser(user.id);
  }

  @Mutation('resetPassword')
  async ResetPassword(@Args('input') input: ResetPassword) {
    await this.auth.resetpassword(input);
    return true;
  }

  @Mutation('logout')
  logout(@Context() ctx: { res: Response }) {
    ctx.res.clearCookie('access_token', {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      path: '/',
    });

    return true;
  }

  @Mutation('editProfile')
  async editProfile(@Args('input') input: EditProfile) {
    return await this.auth.editProfile(input);
  }

  @Mutation('changePassword')
  async changePassword(@Args('input') input: ChangePassword) {
    return await this.auth.changePassword(input);
  }
}
