import { Module } from '@nestjs/common';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { StudentController } from './student/student.controller.js';

@Module({
  imports: [],
  controllers: [AppController, StudentController],
  providers: [AppService],
})
export class AppModule {}
