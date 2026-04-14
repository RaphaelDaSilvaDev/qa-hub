import { Serializer } from '@nestjs/microservices';
export class PlainJsonSerializer implements Serializer {
	serialize(value: any) {
		return value.data;
	}
}
