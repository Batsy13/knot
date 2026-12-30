import {
	type ArgumentsHost,
	Catch,
	type ExceptionFilter,
	HttpException,
	HttpStatus,
	Logger,
} from "@nestjs/common";
import type { Request, Response } from "express";
import { Prisma } from "../../generated/prisma/client.js";

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
	private readonly logger = new Logger(AllExceptionsFilter.name);

	catch(exception: unknown, host: ArgumentsHost) {
		const context = host.switchToHttp();
		const response = context.getResponse<Response>();
		const request = context.getRequest<Request>();
		const { status, message } = this.resolve(exception);

		if (status >= 500) {
			this.logger.error(
				exception instanceof Error ? exception.stack : exception,
			);
		}

		response.status(status).json({
			statusCode: status,
			error: HttpStatus[status],
			message,
			path: request.path,
			timestamp: new Date().toISOString(),
		});
	}

	private resolve(exception: unknown): {
		status: number;
		message: string | string[];
	} {
		if (exception instanceof HttpException) {
			const body = exception.getResponse();
			const message =
				typeof body === "object" && "message" in body
					? (body.message as string | string[])
					: exception.message;

			return { status: exception.getStatus(), message };
		}

		if (exception instanceof Prisma.PrismaClientKnownRequestError) {
			if (exception.code === "P2002") {
				return {
					status: HttpStatus.CONFLICT,
					message: "Resource already exists",
				};
			}
			if (exception.code === "P2025") {
				return { status: HttpStatus.NOT_FOUND, message: "Resource not found" };
			}
		}

		return {
			status: HttpStatus.INTERNAL_SERVER_ERROR,
			message: "Internal server error",
		};
	}
}
