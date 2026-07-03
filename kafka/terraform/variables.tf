variable "confluent_cloud_api_key" {
  description = "Confluent Cloud API Key (Cloud-level, from cloud.confluent.com > API Keys)"
  type        = string
  sensitive   = true
}

variable "confluent_cloud_api_secret" {
  description = "Confluent Cloud API Secret"
  type        = string
  sensitive   = true
}

variable "cluster_id" {
  description = "Confluent Kafka cluster ID (e.g. lkc-xxxxx)"
  type        = string
}

variable "cluster_rest_endpoint" {
  description = "Kafka cluster REST endpoint (e.g. https://pkc-xxxxx.ap-southeast-2.aws.confluent.cloud:443)"
  type        = string
}

variable "cluster_api_key" {
  description = "Kafka cluster-scoped API Key"
  type        = string
  sensitive   = true
}

variable "cluster_api_secret" {
  description = "Kafka cluster-scoped API Secret"
  type        = string
  sensitive   = true
}

variable "schema_registry_id" {
  description = "Schema Registry cluster ID (e.g. lsrc-xxxxx)"
  type        = string
}

variable "schema_registry_rest_endpoint" {
  description = "Schema Registry REST endpoint (e.g. https://psrc-xxxxx.ap-southeast-2.aws.confluent.cloud)"
  type        = string
}

variable "schema_registry_api_key" {
  description = "Schema Registry-scoped API Key"
  type        = string
  sensitive   = true
}

variable "schema_registry_api_secret" {
  description = "Schema Registry-scoped API Secret"
  type        = string
  sensitive   = true
}
