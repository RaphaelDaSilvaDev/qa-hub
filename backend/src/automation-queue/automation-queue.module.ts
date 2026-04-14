import { Module } from '@nestjs/common';
import { AutomationQueueController } from './automation-queue.controller';
import { AutomationQueueService } from './automation-queue.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PlainJsonSerializer } from './outbound-serializer';

@Module({
	imports: [
		ClientsModule.register([
			{
				name: 'AUTOMATION_SERVICE',
				transport: Transport.RMQ,
				options: {
					urls: [process.env.RABBITMQ_URL || 'amqp://guest:guest@localhost:5672'],
					queue: process.env.AUTOMATION_EXECUTE_QUEUE || 'automate_execute',
					serializer: new PlainJsonSerializer(),
					queueOptions: {
						durable: true,
						arguments: {
							'x-dead-letter-exchange':
								process.env.AUTOMATION_EXECUTE_EXCHANGE_DLX || 'automate_execute_dlx',
							'x-dead-letter-routing-key':
								process.env.AUTOMATION_EXECUTE_QUEUE_DLQ || 'automate_execute_dlq',
						},
					},
				},
			},
		]),
	],
	controllers: [AutomationQueueController],
	providers: [AutomationQueueService],
	exports: [ClientsModule, AutomationQueueService],
})
export class AutomationQueueModule {}
