// Importa as implementações dos repositórios
import { InMemoryUserRepository } from '../repositories/InMemoryUserRepository.js';
import { DbUserRepository } from '../repositories/DbUserRepository.js';

/**
 * Factory Function - Padrão Factory
 *
 * Esta função é responsável por criar e retornar a implementação correta
 * do repositório baseada no tipo solicitado.
 *
 * O padrão Factory encapsula a lógica de criação de objetos,
 * permitindo que o código cliente não precise conhecer os detalhes
 * de como cada implementação é criada.
 *
 * @param {string} type - Tipo do repositório ('memory' ou 'database')
 * @returns {Object} - Instância do repositório solicitado
 */
export function createUserRepository(type) {
  console.log(`[Factory] Criando repositório do tipo: ${type}`);

  // Switch case para determinar qual implementação criar
  switch (type.toLowerCase()) {
    case 'memory':
    case 'inmemory':
      console.log(`[Factory] Retornando InMemoryUserRepository`);
      return new InMemoryUserRepository();

    case 'database':
    case 'db':
      console.log(`[Factory] Retornando DbUserRepository`);
      return new DbUserRepository();

    default:
      // Lança erro se o tipo não for reconhecido
      throw new Error(`Tipo de repositório não suportado: ${type}. Use 'memory' ou 'database'.`);
  }
}

/**
 * Lista os tipos de repositório disponíveis
 * Função auxiliar para demonstrar os tipos suportados
 *
 * @returns {Array} - Array com os tipos disponíveis
 */
export function getAvailableRepositoryTypes() {
  return ['memory', 'inmemory', 'database', 'db'];
}