import ApiService from "./ApiService";

class ProfissionalService {
  async listarTodos() {
    try {
      return await ApiService.get("/profissionais");
    } catch (error) {
      console.error("Erro ao listar profissionais:", error);
      return [];
    }
  }

  async buscarPorCPF(cpf) {
    const profissionais = await this.listarTodos();
    return profissionais.find((v) => v.cpf === cpf);
  }

  async salvar(profissional) {
    //se tem ID, atualiza
    if (profissional.id) {
      return await ApiService.put(
        `/profissionais/${profissional.id}`,
        profissional
      );
    } else {
      //se não, cadastra novo
      return await ApiService.post("/profissionais", profissional);
    }
  }

  async excluir(id) {
    try {
      await ApiService.delete(`/profissionais/${id}`);
      return true;
    } catch (error) {
      console.error("Erro ao excluir profissional:", error);
      throw error;
    }
  }

  async verificarCPFDuplicado(cpf) {
    const Profissionais = await this.listarTodos();
    const cpfNum = cpf.replace(/\D/g, "");
    return Profissionais.some((v) => v.cpf.replace(/\D/g, "") === cpfNum);
  }

  async filtrar(termo) {
    const Profissionais = await this.listarTodos();
    const termoLower = termo.toLowerCase();

    return Profissionais.filter(
      (v) =>
        v.nome.toLowerCase().includes(termoLower) ||
        v.cpf.toLowerCase().includes(termoLower) ||
        v.funcao.toLowerCase().includes(termoLower) ||
        v.vinculo.toLowerCase().includes(termoLower)
    );
  }
}

export default new ProfissionalService();
