import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { StudentModule } from './student/student.module.js';
import { FacultyModule } from './faculty/faculty.module.js';
import { ProductModule } from './product/product.module.js';

@Module({
  imports: [StudentModule, FacultyModule, ProductModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
