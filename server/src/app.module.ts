import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { Request, Response } from 'express';
import { ListingModule } from './listing/listing.module';
import { PromotionModule } from './promotion/promotion.module';
import { RatingModule } from './rating/rating.module';
import { SavedModule } from './saved/saved.module';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      typePaths: [join(process.cwd(), 'src/**/*.graphql')],
      definitions: {
        path: join(process.cwd(), 'src/graphql.ts'),
        outputAs: 'class',
      },
      context: ({ req, res }: { req: Request; res: Response }) => ({
        req,
        res,
      }),
      playground: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault() as any],
      csrfPrevention: false,
    }),
    AuthModule,
    ListingModule,
    PromotionModule,
    RatingModule,
    SavedModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
