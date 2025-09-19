/**
 * Implementação de repositório que simula persistência em banco de dados
 * Esta implementação apenas simula a operação de salvar no banco,
 * mas não faz conexão real com um banco de dados
 */
export class DbUserRepository {
  constructor() {
    // Simula uma configuração de conexão com banco
    this.connectionString = "mongodb://localhost:27017/users";
  }

  /**
   * Simula salvar um usuário no banco de dados
   * @param {Object} user - O objeto usuário a ser salvo
   */
  save(user) {
    // Simula a operação de salvamento no banco
    // Em uma implementação real, aqui seria feita a conexão e persistência

    // Imprime no console qual implementação foi usada
    console.log(`[DbUserRepository] Simulando salvamento no banco de dados...`);
    console.log(`[DbUserRepository] Conectando em: ${this.connectionString}`);
    console.log(`[DbUserRepository] Usuário salvo no banco:`, user);
    console.log(`[DbUserRepository] Operação de banco concluída com sucesso!`);
  }
}