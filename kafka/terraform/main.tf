terraform {
  required_providers {
    confluent = {
      source  = "confluentinc/confluent"
      version = "~> 2.0"
    }
  }
}

provider "confluent" {
  cloud_api_key    = var.confluent_cloud_api_key
  cloud_api_secret = var.confluent_cloud_api_secret
}

resource "confluent_kafka_topic" "demo_topic" {
  kafka_cluster {
    id = var.cluster_id
  }

  topic_name       = "demo-topic"
  partitions_count = 6

  config = {
    "retention.ms" = "604800000" # 7 days
  }

  rest_endpoint = var.cluster_rest_endpoint

  credentials {
    key    = var.cluster_api_key
    secret = var.cluster_api_secret
  }
}

resource "confluent_schema" "demo_topic_value" {
  schema_registry_cluster {
    id = var.schema_registry_id
  }

  rest_endpoint = var.schema_registry_rest_endpoint
  subject_name  = "demo-topic-value"
  format        = "AVRO"
  schema        = file("${path.module}/schemas/demo.avsc")

  credentials {
    key    = var.schema_registry_api_key
    secret = var.schema_registry_api_secret
  }
}
