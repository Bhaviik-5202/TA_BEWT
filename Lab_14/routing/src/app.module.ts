import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { RoutingController } from './routing/routing.controller.js';

@Module({
  imports: [],
  controllers: [AppController, RoutingController],
  providers: [AppService],
})
export class AppModule {}
