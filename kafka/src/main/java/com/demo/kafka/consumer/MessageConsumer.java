package com.demo.kafka.consumer;

import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.support.Acknowledgment;
import org.springframework.stereotype.Component;

@Component
public class MessageConsumer {

    private static final Logger log = LoggerFactory.getLogger(MessageConsumer.class);

    @KafkaListener(topics = "${kafka.topic.name}", groupId = "${spring.kafka.consumer.group-id}")
    public void consume(ConsumerRecord<String, String> record, Acknowledgment acknowledgment) {
        try {
            log.info("=================================================");
            log.info("Received message");
            log.info("  Topic     : {}", record.topic());
            log.info("  Partition : {}", record.partition());
            log.info("  Offset    : {}", record.offset());
            log.info("  Key       : {}", record.key());
            log.info("  Value     : {}", record.value());
            log.info("  Timestamp : {}", record.timestamp());
            log.info("=================================================");

            // Manually commit the offset after successful processing
//            acknowledgment.acknowledge();
            log.info("Offset committed for partition={} offset={}", record.partition(), record.offset());

        } catch (Exception e) {
            log.error("Failed to process message at partition={} offset={}: {}",
                    record.partition(), record.offset(), e.getMessage(), e);
            // Do NOT acknowledge — offset will not advance, message will be reprocessed
        }
    }
}
