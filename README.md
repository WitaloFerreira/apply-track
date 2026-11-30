# ApplyTrack

Gerenciador de candidaturas com quadro Kanban, feito para organizar a busca por estágio: em que etapa cada processo está, quando apliquei e quais vagas estão paradas sem resposta.

**🔗 Demo:** https://apply-track-taupe.vercel.app

> ⚠️ O backend roda em hospedagem gratuita e "dorme" depois de alguns minutos sem uso, então o **primeiro acesso pode levar até cerca de 1 minuto**. Projeto de portfólio: use dados fictícios e uma senha que você não usa em outros lugares.
> 
| Visão Desktop | Visão Mobile |
| :---: | :---: |
| ![Quadro Kanban](docs/kanban.png) | ![Versão Mobile](docs/mobile.png) |

## Funcionalidades

- Cadastro, login e logout com JWT em cookie `HttpOnly`
- Quadro Kanban: **Candidatou, Entrevista, Teste Técnico, Oferta, Rejeitado**
- Criar, editar e excluir candidaturas
- Avançar de etapa ou rejeitar, com observação opcional
- Arrastar e soltar os cards entre as colunas
- Histórico de status de cada candidatura (linha do tempo com datas e observações)
- Alerta de follow-up para candidaturas sem resposta
- Layout responsivo

## Stack

| Camada | Tecnologias |
|---|---|
| Backend | Java 21, Spring Boot 4, Spring Security, Spring Data JPA, Bean Validation, MapStruct |
| Banco de dados | PostgreSQL, migrations com Flyway |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, React Router, Axios, dnd-kit |
| Infra | Docker, Vercel (frontend), Render (backend), Neon (PostgreSQL) |

## Arquitetura

```
Navegador ──► Vercel (React + rewrite /api) ──► Render (Spring Boot em Docker) ──► Neon (PostgreSQL)
```

O frontend chama `/api/...` no próprio domínio da Vercel, que repassa a requisição ao backend. Assim o navegador enxerga um único site e o cookie de autenticação é *first-party*, sem depender de `SameSite=None`. O backend segue a arquitetura em camadas **Controller → Service → Repository**, com DTOs entre a API e as entidades.

## Destaques técnicos

- **Autenticação com JWT em cookie `HttpOnly`** (`SameSite=Lax`, `Secure` em produção): o token não é legível por JavaScript, ao contrário do que aconteceria com `localStorage`. O endpoint `GET /auth/me` permite ao frontend saber se há sessão sem tocar no token.
- **Histórico de status como entidade própria**: cada mudança grava status anterior, novo, data e nota, formando uma trilha de auditoria.
- **DTOs com MapStruct e autorização por recurso**: as entidades não são expostas pela API, e toda operação confere se o usuário logado é o dono da candidatura.
- **Erros tratados em um só lugar**, com `@RestControllerAdvice` e respostas padronizadas.
- **Schema versionado com Flyway** (`ddl-auto=validate`), build Docker em duas etapas e segredos fora do repositório.

<details>
<summary>Endpoints da API</summary>

Todas as rotas, exceto cadastro e login, exigem o cookie de autenticação.

| Método | Rota | Descrição |
|---|---|---|
| POST | `/auth` | Cadastro |
| POST | `/auth/login` | Login (define o cookie) |
| POST | `/auth/logout` | Logout (expira o cookie) |
| GET | `/auth/me` | Dados do usuário logado |
| GET | `/applications` | Lista as candidaturas do usuário |
| POST | `/applications` | Cria uma candidatura |
| GET | `/applications/{id}` | Busca uma candidatura |
| PATCH | `/applications/{id}` | Edita os dados da candidatura |
| DELETE | `/applications/{id}` | Exclui a candidatura |
| PATCH | `/applications/{id}/advance` | Avança para a próxima etapa |
| PATCH | `/applications/{id}/reject` | Rejeita a candidatura |
| PATCH | `/applications/{id}/status` | Define o status diretamente (arrastar e soltar) |
| GET | `/applications/{id}/status` | Histórico de status |

</details>

## Rodando localmente

**Pré-requisitos:** Java 21, Maven, Node.js 20+ e PostgreSQL.

1. **Clone e crie o banco**
   ```bash
   git clone https://github.com/WitaloFerreira/apply-track.git
   ```
   ```sql
   CREATE DATABASE applytrack;
   ```

2. **Backend**
   ```bash
   cd backend/apply-track
   cp .env.example .env
   mvn spring-boot:run
   ```
   Preencha o `.env` com `DB_USER`, `DB_PASSWORD` e `JWT_SECRET` (um valor longo e aleatório). `DB_URL`, `CORS_ORIGINS` e `COOKIE_SECURE` são opcionais e já têm padrões para uso local. A API sobe em `http://localhost:8080` e o Flyway cria as tabelas na primeira execução.

3. **Frontend**
   ```bash
   cd applytrack-web
   npm install
   npm run dev
   ```
   Abre em `http://localhost:5173` e, por padrão, aponta para a API local. Em produção, a variável `VITE_API_URL` vale `/api`.


## Autor

**Witalo Ferreira**
[GitHub](https://github.com/WitaloFerreira) · [LinkedIn](https://www.linkedin.com/in/witalo-ferreira-630b48305/)