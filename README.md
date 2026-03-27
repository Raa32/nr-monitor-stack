# NR-Ready Monitor Stack

A containerised observability stack built to simulate environments 
I'd support in a Technical Support Engineer role.

## Stack
- **Node.js** — metrics app exposing system data via HTTP
- **Prometheus** — metrics collection and monitoring
- **Docker + Docker Compose** — containerised deployment
- **Ansible** — automated environment provisioning

## How it works
The Node.js app runs inside a Docker container and exposes a JSON 
endpoint with live system metrics: hostname, platform, uptime, and 
memory usage. Prometheus runs as a sidecar container on port 9090. 
Ansible provisions the environment from scratch before Docker Compose 
starts the stack.

## Quick start

**1. Provision with Ansible:**
```bash
ansible-playbook ansible/playbook.yml --ask-become-pass
```

**2. Start the stack:**
```bash
docker-compose up --build -d
```

**3. Test the metrics endpoint:**
```bash
curl http://localhost:3000
```

**4. Open Prometheus UI:**
```
http://localhost:9090
```

## Sample output
```json
{
  "hostname": "fd6f1d7f54f4",
  "platform": "linux",
  "uptime_seconds": 883,
  "memory": {
    "total_mb": 7581,
    "free_mb": 6674
  },
  "timestamp": "2026-03-27T10:49:17.747Z"
}
```

## Why I built this
New Relic's TSE role requires hands-on experience with containerised 
services, Linux environments, configuration management, and monitoring 
tools. This project covers all four in a single deployable stack.
