import asyncio
import json

from aio_pika import IncomingMessage
from pydantic import ValidationError

from async_job_service.services.run_automation_service import execute_automation
from src.async_job_service.core.rabbitmq import get_channel, setup_queue
from src.async_job_service.queues.schemas import RunAutomation


async def handle_message(message: IncomingMessage):
	print(message)
	try:
		payload = json.loads(message.body)

		job_type = payload.get('type')

		if job_type == 'run_automation':
			job = RunAutomation(**payload)
			await execute_automation(job)

		await message.ack()
	except ValidationError as e:
		print(e)
		await message.reject(requeue=False)

	except Exception as e:
		print(e)
		await message.nack(requeue=False)


async def consume():
	try:
		channel = await get_channel()
		queue = await setup_queue(channel)

		await queue.consume(handle_message)

		# mantém vivo sem crash em cancel
		while True:
			await asyncio.sleep(3600)

	except asyncio.CancelledError:
		print('🛑 Worker cancelado com segurança')
		return
