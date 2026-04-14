import { ArgumentsHost, Catch, ExceptionFilter, HttpException, InternalServerErrorException } from '@nestjs/common';
import { prismaErrorMap } from '../errors/prisma-error-map';

@Catch()
export class PrismaExceptionFilter implements ExceptionFilter {
	catch(exception: any, host: ArgumentsHost) {
		const isDev = process.env.APP_ENV !== 'production';
		if (exception?.code && prismaErrorMap[exception.code]) {
			throw prismaErrorMap[exception.code](exception);
		}

		if (exception instanceof HttpException) {
			throw exception;
		}

		throw new InternalServerErrorException(isDev ? exception?.message : 'Unexpected error');
	}
}
