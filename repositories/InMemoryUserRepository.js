/**
 * Implementação de repositório que armazena dados em memória
 * Esta é uma implementação simples que não persiste os dados após o programa terminar
 */
export class InMemoryUserRepository {
  constructor() {
    // Array para armazenar os usuários em memória
    this.users = [];
  }

  /**
   * Salva um usuário na memória
   * @param {Object} user - O objeto usuário a ser salvo
   */
  save(user) {
    // Adiciona o usuário ao array em memória
    this.users.push(user);

    // Imprime no console qual implementação foi usada
    console.log(`[InMemoryUserRepository] Usuário salvo em memória:`, user);
    console.log(`[InMemoryUserRepository] Total de usuários em memória: ${this.users.length}`);
  }
}