output "topic_name" {
  value = confluent_kafka_topic.demo_topic.topic_name
}

output "schema_id" {
  value = confluent_schema.demo_topic_value.schema_identifier
}
