URL Shortener - Complete project

Conteúdo:
- backend/: NestJS scaffold (api)
- frontend/: Angular app (components, services, guards, tests)
- backend-worker/: Redis worker
- docker-compose.yml
- setup.sh (script to commit & push to your repo)

Instruções rápidas:
1. Extraia este ZIP.
2. Edite setup.sh com sua URL de repositório (REPO_URL) se necessário.
3. Execute `./setup.sh` para inicializar git e tentar dar push.
4. Copie backend/.env.example para backend/.env e atualize as chaves.
5. Rode `docker compose up --build`.
