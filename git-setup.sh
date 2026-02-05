#!/bin/bash

# Script de configuração Git para PetManager MT
# Execute este script no Git Bash

echo "🚀 Configurando repositório Git..."

# 1. Inicializar repositório (se necessário)
if [ ! -d .git ]; then
    echo "📦 Inicializando repositório Git..."
    git init
    echo "✅ Repositório inicializado"
fi

# 2. Configurar usuário (ajuste com seus dados)
echo "👤 Configurando usuário Git..."
git config user.name "Jorge Luis Gonçalves de Souza"
git config user.email "jorgesouza9251@gmail.com"
echo "✅ Usuário configurado"

# 3. Adicionar todos os arquivos
echo "📁 Adicionando arquivos..."
git add .
echo "✅ Arquivos adicionados"

# 4. Verificar status
echo "📊 Status do repositório:"
git status

# 5. Fazer commit
echo "💾 Criando commit..."
git commit -m "feat: implementação completa do PetManager MT

- Sistema completo de gerenciamento de pets e tutores
- Autenticação JWT com refresh token
- CRUD completo com upload de fotos
- Paginação e busca por nome
- Layout responsivo com Tailwind CSS
- Lazy loading de rotas
- Testes unitários com Jest
- Docker e docker-compose configurados
- Variáveis de ambiente
- Documentação completa (README.md e DOCKER.md)
- Nginx otimizado para produção

Requisitos atendidos:
✅ React + TypeScript
✅ Axios para requisições
✅ Layout responsivo
✅ Tailwind CSS
✅ Lazy Loading Routes
✅ Paginação (10 por página)
✅ Testes unitários
✅ Autenticação JWT
✅ CRUD completo
✅ Upload de fotos
✅ Docker

Desenvolvido por: Jorge Luis Gonçalves de Souza
Vaga: Desenvolvedor Front-End
Localização: Cuiabá/MT"

echo "✅ Commit criado com sucesso!"

# 6. Mostrar log
echo "📜 Último commit:"
git log -1 --oneline

echo ""
echo "🎉 Repositório configurado com sucesso!"
echo ""
echo "📝 Próximos passos:"
echo "1. Crie um repositório no GitHub"
echo "2. Execute: git remote add origin [URL_DO_REPOSITORIO]"
echo "3. Execute: git branch -M main"
echo "4. Execute: git push -u origin main"
echo ""
echo "✅ Pronto para submissão!"
