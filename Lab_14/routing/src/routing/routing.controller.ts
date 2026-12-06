import {
  Controller,
  Get,
  Post,
  All,
  HttpCode,
  Redirect,
  Header,
  Param,
} from '@nestjs/common';

@Controller('routing')
export class RoutingController {
  // 1. Demonstrate @All Decorator
  @All('all')
  allMethods() {
    return 'This route accepts all HTTP methods';
  }

  // 2. Demonstrate @HttpCode Decorator
  @Post('status')
  @HttpCode(200)
  httpCode() {
    return 'HTTP Status Code: 200';
  }

  // 3. Demonstrate @Redirect Decorator
  @Get('redirect')
  @Redirect('https://nestjs.com', 302)
  redirect() {
    return 'Redirecting...';
  }

  // 4. Demonstrate @Header Decorator
  @Get('header')
  @Header('Custom-Header', 'NestJS Routing')
  header() {
    return 'Custom Header Added';
  }

  // 5. Demonstrate Route Wildcards
  @Get('wildcard/*')
  wildcard() {
    return 'Wildcard Route Matched';
  }

  // 6A. Get ID from Parameters
  @Get('student/:id')
  getId(@Param('id') id: string) {
    return 'Student ID: ' + id;
  }

  // 6B. Get Prime Numbers Between Start and End
  @Get('prime/:start/:end')
  getPrimes(@Param('start') start: string, @Param('end') end: string) {
    const primes = [];

    for (let num = Number(start); num <= Number(end); num++) {
      if (num < 2) continue;

      let isPrime = true;

      for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
          isPrime = false;
          break;
        }
      }

      if (isPrime) primes.push(num);
    }

    return primes;
  }

  // 6C. Pagination - 5 Records Per Page
  @Get('pagination/:pageNo')
  pagination(@Param('pageNo') pageNo: string) {
    const page = Number(pageNo);
    const start = (page - 1) * 5 + 1;
    const end = page * 5;

    return `Start Record: ${start}, End Record: ${end}`;
  }
}
