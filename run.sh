#!/bin/bash
set -e

echo "=== PO Muni Condes123455 - Starting Services ==="

if ! command -v docker &> /dev/null; then
    echo "Error: Docker is not installed"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "Error: Docker Compose is not installed"
    exit 1
fi

echo "Validating environment..."
if [ ! -f .env ]; then
    echo "Warning: .env file not found, copying from .env.example"
    cp .env.example .env
fi

echo "Building and starting services..."
docker-compose down 2>/dev/null || true
docker-compose build --parallel
docker-compose up -d

echo "Waiting for services to be healthy..."
sleep 10

for service in pac-service document-service item-service user-service frontend; do
    echo "Checking $service..."
    max_attempts=30
    attempt=0
    while [ $attempt -lt $max_attempts ]; do
        if docker-compose ps $service | grep -q "healthy"; then
            echo "$service is healthy"
            break
        fi
        echo "Waiting for $service... ($((attempt + 1))/$max_attempts)"
        sleep 2
        attempt=$((attempt + 1))
    done
    if [ $attempt -eq $max_attempts ]; then
        echo "Warning: $service may not be healthy"
    fi
done

echo ""
echo "=== Services Started ==="
echo "Frontend: http://localhost:3000"
echo "PAC Service: http://localhost:9001"
echo "Document Service: http://localhost:9002"
echo "Item Service: http://localhost:9003"
echo "User Service: http://localhost:9004"
echo ""
echo "Run 'docker-compose logs -f' to view logs"
echo "Run 'docker-compose down' to stop services"