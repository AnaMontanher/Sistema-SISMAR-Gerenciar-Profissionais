import pool from "../config/database.js";

function converterDataBrasileira(data) {
  if (!data) return null;
  const [dia, mes, ano] = data.split("/");
  return `${ano}-${mes}-${dia}`;
}
class ProfissionalModel {
  //1° método: listar todos os profissionais
  static async listarTodos() {
    const [rows] = await pool.query(
      "select * from profissionais order by id desc"
    );
    return rows;
  }
  //Busca por ID:
  static async buscarPorID(id) {
    const [rows] = await pool.query(
      "select * from profissionais WHERE id = ?",
      [id]
    );
    return rows[0];
  }

  //Criar novo Profissional
  static async criar(profissional) {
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
    } = profissional;
    const dtaNascSQL = converterDataBrasileira(dtaNasc);
    const dtaInicioSQL = converterDataBrasileira(dtaInicio);
    const [result] = await pool.query(
      "INSERT INTO profissionais (cpf, nome, email, telefone, genero, estCivil, escolaridade, endereco, bairro, cidade, uf, cep, dtaNasc, dtaInicio, especialidade, funcao, vinculo, registro) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
      [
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
        dtaNascSQL,
        dtaInicioSQL,
        especialidade,
        funcao,
        vinculo,
        registro,
      ]
    );
    return {
      id: result.insertId,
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
      dtaNascSQL,
      dtaInicioSQL,
      especialidade,
      funcao,
      vinculo,
      registro,
    };
  }
  //Atualizar Profissional
  static async atualizar(id, profissional) {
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
    } = profissional;

    const [result] = await pool.query(
      "UPDATE profissionais SET cpf = ?,nome = ?,email = ?,telefone = ?,genero = ?,estCivil = ?,escolaridade = ?,endereco = ?,bairro = ?,cidade = ?,uf = ?, cep = ?,dtaNasc = ?,dtaInicio = ?,especialidade = ?, funcao = ?, vinculo = ?,registro = ? WHERE id = ?",
      [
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
        id,
      ]
    );
    if (result.affectedRows === 0) {
      return null;
    }
    return {
      id,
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
    };
  }

  //excluir
  static async excluir(id) {
    const [result] = await pool.query(
      "DELETE FROM profissionais WHERE id = ?",
      [id]
    );
    return result.affectedRows > 0;
  }

  //Filtar profissionais por termo de busca
  static async filtrar(termo) {
    const termoBusca = `%${termo}%`;
    const [rows] = await pool.query(
      "SELECT * FROM profissionais WHERE  cpf LIKE ? OR  nome LIKE ? OR email LIKE ? OR especialidade LIKE ? OR funcao LIKE ? OR vinculo LIKE ? OR registro LIKE ? ORDER BY id DESC",
      [
        termoBusca,
        termoBusca,
        termoBusca,
        termoBusca,
        termoBusca,
        termoBusca,
        termoBusca,
      ]
    );
    return rows;
  }
}
export default ProfissionalModel;
