# URL Shortener

## Como rodar o projeto

1. Clone este repositório:

   ```bash
   git clone https://github.com/muterle/p4d-url-shortener.git
   cd p4d-url-shortener
   ```

2. Suba os containers com Docker Compose:

docker-compose up --build

3. Acesse o frontend em http://localhost:4200
4. O backend estará disponível em http://localhost:3000
5. O worker Redis estará rodando em segundo plano processando os cliques.

Observações

Certifique-se de substituir STRIPE_SECRET_KEY no arquivo docker-compose.yml com sua chave de teste do Stripe.

O MongoDB e o Redis serão inicializados automaticamente pelos containers Docker.
