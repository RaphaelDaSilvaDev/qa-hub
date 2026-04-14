import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { SendToQueueDTO } from './dtos/automation-queue.dto';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class AutomationQueueService {
	constructor(@Inject('AUTOMATION_SERVICE') private client: ClientProxy) {}

	async sendToQueue(data: SendToQueueDTO) {
		const payload = {
			type: 'run_automation',
			...data,
		};

		try {
			await lastValueFrom(this.client.emit('run_automation', payload));
			return { success: true };
		} catch (error: unknown) {
			console.error('Erro ao enviar para fila:', error);
			return { success: false };
		}
	}
}
