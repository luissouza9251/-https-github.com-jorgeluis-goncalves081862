@echo off
REM Script de configuração Git para PetManager MT
REM Execute este script no CMD ou PowerShell

echo 🚀 Configurando repositório Git...
echo.

REM 1. Verificar se Git está instalado
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Git não está instalado!
    echo.
    echo 📥 Instale o Git:
    echo 1. Acesse: https://git-scm.com/download/win
    echo 2. Baixe e instale
    echo 3. Reinicie o terminal
    echo 4. Execute este script novamente
    pause
    exit /b 1
)

echo ✅ Git encontrado!
echo.

REM 2. Inicializar repositório (se necessário)
if not exist .git (
    echo 📦 Inicializando repositório Git...
    git init
    echo ✅ Repositório inicializado
    echo.
)

REM 3. Configurar usuário
echo 👤 Configurando usuário Git...
git config user.name "Jorge Luis Gonçalves de Souza"
git config user.email "jorgesouza9251@gmail.com"
echo ✅ Usuário configurado
echo.

REM 4. Adicionar todos os arquivos
echo 📁 Adicionando arquivos...
git add .
echo ✅ Arquivos adicionados
echo.

REM 5. Verificar status
echo 📊 Status do repositório:
git status
echo.

REM 6. Fazer commit
echo 💾 Criando commit...
git commit -m "feat: implementação completa do PetManager MT" -m "- Sistema completo de gerenciamento de pets e tutores" -m "- Autenticação JWT com refresh token" -m "- CRUD completo com upload de fotos" -m "- Paginação e busca por nome" -m "- Layout responsivo com Tailwind CSS" -m "- Lazy loading de rotas" -m "- Testes unitários com Jest" -m "- Docker e docker-compose configurados" -m "- Variáveis de ambiente" -m "- Documentação completa" -m "" -m "Desenvolvido por: Jorge Luis Gonçalves de Souza" -m "Vaga: Desenvolvedor Front-End" -m "Localização: Cuiabá/MT"

if %ERRORLEVEL% EQU 0 (
    echo ✅ Commit criado com sucesso!
    echo.
) else (
    echo ⚠️ Nada para commitar ou erro no commit
    echo.
)

REM 7. Mostrar log
echo 📜 Último commit:
git log -1 --oneline
echo.

echo 🎉 Repositório configurado com sucesso!
echo.
echo 📝 Próximos passos:
echo 1. Crie um repositório no GitHub
echo 2. Execute: git remote add origin [URL_DO_REPOSITORIO]
echo 3. Execute: git branch -M main
echo 4. Execute: git push -u origin main
echo.
echo ✅ Pronto para submissão!
echo.

pause
