## Kill process

```bash
    lsof -i
    # find PID number
    kill -9 PID
```

## Debug

1. Start app in debug mode;
```bash
  pnpm run debug
```
2. Tap in chrome tab `chrome://inspect`;
3. Check `Discover network targets` and config ports. See ports in `package.json`  `start:debug` script;
4. Click `inspect` to open `Dev Tools`.

## Database Migrations

```bash
  pnpm migration:generate <migration-name>
  pnpm migration:run
  pnpm migration:revert
```

## Swagger

Ypu can open swagger on http://localhost:3000/api

## RabbtiMQ

Commands:

```bash
    pnpm run docker:up
    pnpm run docker:down
    pnpm run docker:logs
    pnpm run docker:restart
```

**RabbitMQ UI** located http://localhost:15672

### How to send and receive messages

1. Send message to queue
```bash
curl -u admin:admin \
  -H "content-type:application/json" \
  -X POST \
  -d '{
    "routing_key":"test",
    "payload": "{\"message\": \"hello\"}",
    "payload_encoding":"string",
    "properties": {
      "content_type": "application/json"
    }
  }' \
  http://localhost:15672/api/exchanges/%2f/amq.default/publish
```

2. Receive message and delete
```bash
curl -u admin:admin \
  -H "content-type:application/json" \
  -X POST -d '{
    "count":1,
    "requeue":false,
    "encoding":"auto",
    "truncate":50000,
    "ackmode":"ack_requeue_false"
  }' \
  http://localhost:15672/api/queues/%2f/test/get
```

## Trace

 - Open Telemetry show logs

```bash
    docker logs otel-collector
```

 - Jagger UI interface http://localhost:16686