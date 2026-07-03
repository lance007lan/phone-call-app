#!/usr/bin/env bash
# Ingest messages into the Kafka demo-topic
# Usage:
#   ./ingest-messages.sh                          — send a batch of default messages
#   ./ingest-messages.sh "My custom message"      — send a single custom message
#   ./ingest-messages.sh interactive              — open an interactive producer prompt

set -euo pipefail

CONTAINER="kafka"
TOPIC="demo-topic"
BOOTSTRAP="localhost:9092"
PRODUCER_BIN="/opt/bitnami/kafka/bin/kafka-console-producer.sh"

# Ensure the container is running
if ! docker ps --format '{{.Names}}' | grep -q "^${CONTAINER}$"; then
  echo "Error: container '${CONTAINER}' is not running. Start it with: docker compose up -d"
  exit 1
fi

send_message() {
  local msg="$1"
  echo "${msg}" | docker exec -i "${CONTAINER}" "${PRODUCER_BIN}" \
    --broker-list "${BOOTSTRAP}" \
    --topic "${TOPIC}"
  echo "  Sent: ${msg}"
}

if [[ "${1:-}" == "interactive" ]]; then
  echo "Opening interactive producer for topic '${TOPIC}'. Type messages and press Enter. Ctrl+C to exit."
  docker exec -it "${CONTAINER}" "${PRODUCER_BIN}" \
    --broker-list "${BOOTSTRAP}" \
    --topic "${TOPIC}"
elif [[ -n "${1:-}" ]]; then
  echo "Sending single message to topic '${TOPIC}'..."
  send_message "$1"
else
  echo "Sending batch of messages to topic '${TOPIC}'..."
  send_message "Hello from Kafka! [1]"
  send_message "Order received: order-id=1001, item=laptop, qty=1"
  send_message "User event: user-id=42, action=login, ts=$(date -u +%Y-%m-%dT%H:%M:%SZ)"
  send_message "Payment processed: amount=299.99, currency=USD, status=success"
  send_message '{"event":"page_view","page":"/home","userId":"u-789","ts":"'"$(date -u +%Y-%m-%dT%H:%M:%SZ)"'"}'
  echo "Done. Check the Spring Boot console for consumed messages."
fi
