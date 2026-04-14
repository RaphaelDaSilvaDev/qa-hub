import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
	catch(exception: any, host: ArgumentsHost) {
		const response = host.switchToHttp().getResponse();

		const status = exception.getStatus();
		const exceptionResponse = exception.getResponse();

		response.status(status).json({
			statusCode: status,
			message: typeof exceptionResponse === 'string' ? exceptionResponse : (exceptionResponse as any).message,
			error: exception.name,
		});
	}
}
