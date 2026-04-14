import asyncio

import aio_pika

from src.async_job_service.core.config import settings


async def get_connection():
	while True:
		try:
			return await aio_pika.connect_robust(settings.rabbitmq_url)
		except Exception as e:
			print(f'RebbitMQ not ready, retrying... ({e})')
			await asyncio.sleep(3)


async def get_channel():
	connection = await get_connection()
	return await connection.channel()


async def setup_queue(channel):
	while True:
		try:
			dlx = await channel.declare_exchange(settings.automation_execute_exchange_dlx, durable=True)

			dlq_queue = await channel.declare_queue(settings.automation_execute_queue_dlq, durable=True)

			await dlq_queue.bind(dlx, routing_key=settings.automation_execute_queue_dlq)

			args = {
				'x-dead-letter-exchange': settings.automation_execute_exchange_dlx,
				'x-dead-letter-routing-key': settings.automation_execute_queue_dlq,
			}

			main_queue = await channel.declare_queue(settings.automation_execute_queue, durable=True, arguments=args)

			return main_queue

		except Exception as e:
			print(f'⏳ RabbitMQ ainda não pronto: {e}')
			await asyncio.sleep(3)
