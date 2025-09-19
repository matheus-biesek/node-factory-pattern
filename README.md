# Factory Pattern com Providers - Demonstração

Este projeto demonstra a implementação do **Padrão Factory** com **Providers** em Node.js, ilustrando como criar diferentes implementações de repositórios de forma desacoplada.

## 🎯 Objetivo

Demonstrar como o padrão Factory permite:
- Criar objetos sem expor a lógica de instanciação
- Alternar entre diferentes implementações facilmente
- Manter o código cliente desacoplado das classes concretas
- Facilitar a adição de novas implementações

## 📁 Estrutura do Projeto

```
dependency-inversion-principle/
├── package.json                      # Configuração do projeto
├── index.js                          # Arquivo principal com demonstração
├── README.md                         # Este arquivo
├── factories/
│   └── UserRepositoryFactory.js      # Factory para criar repositórios
└── repositories/
    ├── InMemoryUserRepository.js     # Implementação em memória
    └── DbUserRepository.js           # Implementação para banco de dados
```

## 🚀 Como Executar

1. **Clone ou baixe o projeto**

2. **Execute o projeto:**
   ```bash
   npm start
   ```

   Ou diretamente:
   ```bash
   node index.js
   ```

## 🔧 Como Funciona

### 1. Factory Function
```javascript
// Cria repositórios baseado no tipo solicitado
const memoryRepo = createUserRepository('memory');
const dbRepo = createUserRepository('database');
```

### 2. Implementações Disponíveis
- **InMemoryUserRepository**: Armazena dados em memória (array)
- **DbUserRepository**: Simula persistência em banco de dados

### 3. Interface Comum
Ambas as implementações possuem o método `save(user)` que:
- Processa o usuário conforme sua estratégia
- Imprime no console qual implementação foi usada

## 📝 Exemplo de Uso

```javascript
import { createUserRepository } from './factories/UserRepositoryFactory.js';

// Criar repositório em memória
const memoryRepo = createUserRepository('memory');
memoryRepo.save({ id: 1, nome: 'João', email: 'joao@email.com' });

// Criar repositório de banco
const dbRepo = createUserRepository('database');
dbRepo.save({ id: 2, nome: 'Maria', email: 'maria@email.com' });
```

## ✅ Vantagens Demonstradas

1. **Desacoplamento**: Código cliente não conhece as classes concretas
2. **Flexibilidade**: Fácil troca entre implementações
3. **Extensibilidade**: Simples adição de novos tipos de repositório
4. **Centralização**: Lógica de criação em um local específico
5. **Testabilidade**: Factory pode ser facilmente mockada

## 🔄 Adicionando Nova Implementação

Para adicionar um novo tipo de repositório (ex: Redis):

1. **Crie a nova classe:**
   ```javascript
   // repositories/RedisUserRepository.js
   export class RedisUserRepository {
     save(user) {
       console.log('[RedisUserRepository] Salvando no Redis:', user);
     }
   }
   ```

2. **Atualize a Factory:**
   ```javascript
   // factories/UserRepositoryFactory.js
   import { RedisUserRepository } from '../repositories/RedisUserRepository.js';

   export function createUserRepository(type) {
     switch (type.toLowerCase()) {
       case 'redis':
         return new RedisUserRepository();
       // ... outros cases
     }
   }
   ```

3. **Use normalmente:**
   ```javascript
   const redisRepo = createUserRepository('redis');
   redisRepo.save(usuario);
   ```

## 🎓 Conceitos de Design Patterns

### Factory Pattern
- **Propósito**: Criar objetos sem especificar suas classes concretas
- **Quando usar**: Quando você precisa de flexibilidade na criação de objetos
- **Benefício**: Reduz acoplamento entre código cliente e implementações

### Dependency Inversion Principle
- **Princípio**: Dependa de abstrações, não de concretizações
- **Aplicação**: O código cliente usa a factory, não instancia diretamente
- **Resultado**: Código mais flexível e testável

## 📊 Saída Esperada

Ao executar `npm start`, você verá:
- Criação de repositórios via Factory
- Demonstração de salvamento em cada implementação
- Tratamento de erro para tipo inválido
- Resumo das vantagens do padrão

## 🛠️ Tecnologias

- **Node.js** (ES Modules)
- **JavaScript** puro (sem frameworks)
- **Padrão Factory** para criação de objetos
- **Comentários didáticos** para facilitar aprendizado

---

*Este projeto é uma demonstração educacional do padrão Factory com foco na simplicidade e clareza conceitual.*