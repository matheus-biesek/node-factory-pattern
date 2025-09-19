/**
 * Demonstração do Padrão Factory com Providers
 *
 * Este arquivo mostra como usar o padrão Factory para criar diferentes
 * implementações de repositórios sem que o código cliente precise
 * conhecer os detalhes de cada implementação.
 */

// Importa a função factory e função auxiliar
import { createUserRepository, getAvailableRepositoryTypes } from './factories/UserRepositoryFactory.js';

console.log('='.repeat(60));
console.log('DEMONSTRAÇÃO DO PADRÃO FACTORY COM PROVIDERS');
console.log('='.repeat(60));

// Dados de exemplo para testar os repositórios
const usuario1 = {
  id: 1,
  nome: 'João Silva',
  email: 'joao@email.com',
  idade: 30
};

const usuario2 = {
  id: 2,
  nome: 'Maria Santos',
  email: 'maria@email.com',
  idade: 25
};

console.log('\n1. TIPOS DE REPOSITÓRIO DISPONÍVEIS:');
console.log('Tipos suportados:', getAvailableRepositoryTypes().join(', '));

console.log('\n' + '='.repeat(40));
console.log('2. TESTANDO REPOSITÓRIO EM MEMÓRIA');
console.log('='.repeat(40));

try {
  // Usa o Factory para criar um repositório em memória
  const memoryRepo = createUserRepository('memory');

  // Testa o método save() do repositório em memória
  memoryRepo.save(usuario1);
  memoryRepo.save(usuario2);

} catch (error) {
  console.error('Erro ao usar repositório em memória:', error.message);
}

console.log('\n' + '='.repeat(40));
console.log('3. TESTANDO REPOSITÓRIO DE BANCO DE DADOS');
console.log('='.repeat(40));

try {
  // Usa o Factory para criar um repositório de banco de dados
  const dbRepo = createUserRepository('database');

  // Testa o método save() do repositório de banco
  dbRepo.save(usuario1);
  dbRepo.save(usuario2);

} catch (error) {
  console.error('Erro ao usar repositório de banco:', error.message);
}

console.log('\n' + '='.repeat(40));
console.log('4. TESTANDO TIPO INVÁLIDO');
console.log('='.repeat(40));

try {
  // Tenta criar um repositório com tipo inválido para mostrar o tratamento de erro
  const invalidRepo = createUserRepository('redis');

} catch (error) {
  console.error('Erro esperado:', error.message);
}

console.log('\n' + '='.repeat(60));
console.log('VANTAGENS DO PADRÃO FACTORY DEMONSTRADAS:');
console.log('='.repeat(60));
console.log('✓ O código cliente não precisa conhecer as classes concretas');
console.log('✓ Fácil adição de novos tipos de repositório');
console.log('✓ Centralização da lógica de criação de objetos');
console.log('✓ Facilita testes unitários (pode-se mockar a factory)');
console.log('✓ Reduz acoplamento entre código cliente e implementações');

console.log('\n📝 Para adicionar um novo tipo de repositório:');
console.log('   1. Crie uma nova classe que implemente o método save()');
console.log('   2. Adicione o novo case no switch da factory');
console.log('   3. O código cliente continua funcionando sem alterações!');