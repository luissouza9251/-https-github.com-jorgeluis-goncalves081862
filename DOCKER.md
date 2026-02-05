# 🐳 Guia Docker - PetManager MT

## 📋 Variáveis de Ambiente

### Configuração Inicial

1. **Copie o arquivo de exemplo:**
```bash
cp .env.example .env
```

2. **Edite o arquivo `.env` conforme necessário:**
```bash
# Exemplo de .env
NODE_ENV=production
VITE_API_BASE_URL=https://pet-manager-api.geia.vip
VITE_APP_NAME=PetManager MT
PORT=3000
VITE_API_TIMEOUT=30000
```

### Variáveis Disponíveis

| Variável | Descrição | Valor Padrão | Obrigatória |
|----------|-----------|--------------|-------------|
| `NODE_ENV` | Ambiente de execução | `production` | Não |
| `VITE_API_BASE_URL` | URL base da API | `https://pet-manager-api.geia.vip` | Sim |
| `VITE_APP_NAME` | Nome da aplicação | `PetManager MT` | Não |
| `PORT` | Porta do container | `3000` | Não |
| `VITE_API_TIMEOUT` | Timeout das requisições (ms) | `30000` | Não |

## 🚀 Como Executar

### Opção 1: Docker Compose (Recomendado)

```bash
# Build e executar
docker-compose up --build

# Executar em background
docker-compose up --build -d

# Ver logs
docker-compose logs -f

# Parar
docker-compose down
```

### Opção 2: Docker Manual

```bash
# Build da imagem
docker build -t pet-manager .

# Executar container
docker run -p 3000:80 --env-file .env pet-manager

# Executar em background
docker run -d -p 3000:80 --env-file .env --name pet-manager pet-manager
```

## 🔧 Comandos Úteis

### Gerenciamento de Containers

```bash
# Listar containers rodando
docker-compose ps

# Ver logs em tempo real
docker-compose logs -f pet-manager

# Reiniciar container
docker-compose restart pet-manager

# Parar e remover tudo
docker-compose down -v

# Rebuild sem cache
docker-compose build --no-cache
```

### Debugging

```bash
# Entrar no container
docker-compose exec pet-manager sh

# Ver variáveis de ambiente
docker-compose exec pet-manager env

# Verificar health check
docker-compose exec pet-manager wget -O- http://localhost/health
```

## 🏗️ Arquitetura Docker

### Multi-stage Build

O Dockerfile utiliza build multi-stage para otimização:

**Stage 1 - Build:**
- Node.js 18 Alpine
- Instala dependências
- Compila aplicação React
- Gera build otimizado

**Stage 2 - Production:**
- Nginx Alpine
- Copia apenas arquivos necessários
- Configuração otimizada para SPA
- Health check integrado

### Benefícios

- ✅ Imagem final leve (~25MB)
- ✅ Apenas arquivos de produção
- ✅ Nginx otimizado
- ✅ Headers de segurança
- ✅ Compressão gzip
- ✅ Cache de assets

## 🔒 Segurança

### Headers Configurados (Nginx)

```nginx
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer-when-downgrade
Content-Security-Policy: default-src 'self' http: https: data: blob: 'unsafe-inline'
```

### Boas Práticas

- ✅ Não commitar arquivo `.env` (está no .gitignore)
- ✅ Usar `.env.example` como template
- ✅ Variáveis sensíveis via secrets (produção)
- ✅ Health checks configurados
- ✅ Restart automático em caso de falha

## 📊 Health Check

O container possui health check configurado:

```yaml
healthcheck:
  test: ["CMD", "wget", "--no-verbose", "--tries=1", "--spider", "http://localhost/health"]
  interval: 30s
  timeout: 10s
  retries: 3
  start_period: 40s
```

**Verificar status:**
```bash
docker-compose ps
# Deve mostrar "healthy" na coluna Status
```

## 🌐 Acesso

Após executar o Docker Compose:

- **URL:** http://localhost:3000
- **Health Check:** http://localhost:3000/health
- **Credenciais:** `admin` / `admin`

## ⚠️ Troubleshooting

### Porta já em uso

```bash
# Verificar o que está usando a porta 3000
netstat -ano | findstr :3000

# Ou mude a porta no .env
PORT=3001
```

### Build falha

```bash
# Limpar cache do Docker
docker system prune -a

# Rebuild sem cache
docker-compose build --no-cache
```

### Container não inicia

```bash
# Ver logs detalhados
docker-compose logs pet-manager

# Verificar configuração
docker-compose config
```

### Variáveis não carregam

```bash
# Verificar se .env existe
ls -la .env

# Verificar conteúdo
cat .env

# Rebuild após alterar .env
docker-compose up --build
```

## 📦 Deploy em Produção

### Recomendações

1. **Use secrets para variáveis sensíveis:**
```yaml
secrets:
  api_key:
    external: true
```

2. **Configure limites de recursos:**
```yaml
deploy:
  resources:
    limits:
      cpus: '0.5'
      memory: 512M
```

3. **Use volumes para logs:**
```yaml
volumes:
  - ./logs:/var/log/nginx
```

4. **Configure backup automático:**
```bash
docker-compose exec pet-manager tar -czf backup.tar.gz /usr/share/nginx/html
```

## 🎯 Checklist de Deploy

- [ ] Arquivo `.env` configurado
- [ ] Variáveis de produção definidas
- [ ] Health check funcionando
- [ ] Logs sendo coletados
- [ ] Backup configurado
- [ ] Monitoramento ativo
- [ ] SSL/TLS configurado (se aplicável)
- [ ] Firewall configurado

---

**Desenvolvido com 🐳 Docker para o Estado de Mato Grosso**
