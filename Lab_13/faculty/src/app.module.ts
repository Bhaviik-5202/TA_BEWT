import { Module } from '@nestjs/common';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { FacultyController } from './faculty/faculty.controller.js';

@Module({
  imports: [],
  controllers: [AppController, FacultyController],
  providers: [AppService],
})
export class AppModule {}
