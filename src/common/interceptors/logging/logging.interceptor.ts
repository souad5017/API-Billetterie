import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest()
    const method = request.method 
    const url = request.url

    const startTime = Date.now()

    return next.handle().pipe(
      tap(()=>{
        const response = context.switchToHttp().getResponse()
        const statusCode = response.statusCode
        const duration = Date.now() - startTime

        console.log(
          `${method} ${url} - Status: ${statusCode} - duration : ${duration}`
        )
      })
    );
  }
}
