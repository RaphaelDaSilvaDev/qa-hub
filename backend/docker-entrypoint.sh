#!/bin/sh

echo "Verificando banco de dados no ambiente: $APP_ENV"

if [ "$APP_ENV" = "development" ]; then
  echo "Rodando Prisma DB Push..."
  npx prisma db push --accept-data-loss
else
  echo "Rodando Prisma Migrate Deploy..."
  npx prisma migrate deploy
fi

echo "Rodando as Seeds"
npm run seed

# Executa o comando passado pelo Docker (npm run start:dev ou prod)
exec "$@"