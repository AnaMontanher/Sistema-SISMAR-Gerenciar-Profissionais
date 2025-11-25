import ProfissionalModel from "../models/ProfissionalModel.js";

class ProfissionalController {
  static async listar(req, res) {
    try {
      const { termo } = req.query;
      let profissionais;
      if (termo) {
        profissionais = await ProfissionalModel.filtrar(termo);
      } else {
        profissionais = await ProfissionalModel.listarTodos();
      }
      res.json(profissionais);
    } catch (error) {
      console.log("Erro ao listar profissionais", error);
      res.status(500).json({
        error: "Erro ao listar profissionais.",
      });
    }
  }

  static async buscarPorId(req, res) {
    try {
      const { id } = req.params;
      const profissional = await ProfissionalModel.buscarPorID(id);
      if (!profissional) {
        return res.status(404).json({ error: "Profissional não encontrado." });
      }
      res.json(profissional);
    } catch (error) {
      console.log("Erro ao listar profissionais", error);
      res.status(500).json({
        error: "Erro ao listar profissionais.",
      });
    }
  }

  static async criar(req, res) {
    console.log("BODY RECEBIDO:", req.body);

    try {
      const {
        cpf,
        nome,
        email,
        telefone,
        genero,
        estCivil,
        escolaridade,
        endereco,
        bairro,
        cidade,
        uf,
        cep,
        dtaNasc,
        dtaInicio,
        especialidade,
        funcao,
        vinculo,
        registro,
      } = req.body;
      if (
        !cpf ||
        !nome ||
        !email ||
        !telefone ||
        !escolaridade ||
        !endereco ||
        !bairro ||
        !cidade ||
        !uf ||
        !cep ||
        !dtaNasc ||
        !dtaInicio ||
        !funcao ||
        !vinculo
      ) {
        return res.status(400).json({
          error:
            "Os campos a seguir são obrigatórios:CPF, Nome, Email, Telefone, Escolaridade, Endereço, Bairro, Cidade, UF, CEP, Data Nascimento, Data Início, Função e Vínculo.",
        });
      }
      //validar CPF
      const cpfRegex = /^\d{3}.\d{3}.\d{3}-\d{2}$/;
      if (!cpfRegex.test(cpf)) {
        return res
          .status(400)
          .json({ error: "Formato de CPF inválido. Use 000.000.000-00" });
      }
      //validar telefone
      const telRegex = /^\(\d{2}\)\s\d{4,5}\-\d{4}$/;
      if (!telRegex.test(telefone)) {
        return res
          .status(400)
          .json({ error: "Formato de telefone inválido. Use (XX) XXXXX-XXXX" });
      }
      //validar email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        return res.status(400).json({ error: "Email deve possuir domínio @" });
      }
      const profissional = await ProfissionalModel.criar(req.body);

      res.status(201).json(profissional);
    } catch (error) {
      console.error("Erro ao criar profissional:", error);

      if (error.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ error: "CPF já está cadastrado." });
      }

      res.status(500).json({ error: "Erro ao criar profissional." });
    }
  }

  static async atualizar(req, res) {
    const { id } = req.params;
    const {
      cpf,
      nome,
      email,
      telefone,
      genero,
      estCivil,
      escolaridade,
      endereco,
      bairro,
      cidade,
      uf,
      cep,
      dtaNasc,
      dtaInicio,
      especialidade,
      funcao,
      vinculo,
      registro,
    } = req.body;
    //validar CPF
    const cpfRegex = /^\d{3}.\d{3}.\d{3}-\d{2}$/;
    if (!cpfRegex.test(cpf)) {
      return res
        .status(400)
        .json({ error: "Formato de CPF inválido. Use 000.000.000-00" });
    }
    //validar telefone
    const telRegex = /^\(\d{2}\)\s\d{4,5}\-\d{4}$/;
    if (!telRegex.test(telefone)) {
      return res
        .status(400)
        .json({ error: "Formato de telefone inválido. Use (XX) XXXXX-XXXX" });
    }
    //validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ error: "Email deve possuir domínio @" });
    }
    const profissional = await ProfissionalModel.atualizar(id, {
      cpf,
      nome,
      email,
      telefone,
      genero,
      estCivil,
      escolaridade,
      endereco,
      bairro,
      cidade,
      uf,
      cep,
      dtaNasc,
      dtaInicio,
      especialidade,
      funcao,
      vinculo,
      registro,
    });
    return res.json(profissional);
  }

  static async excluir(req, res) {
    try {
      const { id } = req.params;
      const sucesso = await ProfissionalModel.excluir(id);
      if (!sucesso) {
        return res.status(404).json({
          error: "Profissional não encontrado.",
        });
      }
      return res.status(204).end();
    } catch (error) {
      console.error("Erro ao excluir profissional:", error);
      res.status(500).json({ error: "Erro ao excluir profissional." });
    }
  }
}

export default ProfissionalController;
