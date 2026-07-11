#!/bin/sh
echo "Waiting for postgres..."
while ! nc -z postgres 5432; do
  sleep 0.1
done
echo "Waiting for redis"
while ! nc -z redis 6379; do
  sleep 0.1
done
sleep 3
echo "PostgreSQL started, now running flask service"
export FLASK_APP=app
export FLASK_ENV=development
/root/.local/bin/flask run -h 0.0.0.0
