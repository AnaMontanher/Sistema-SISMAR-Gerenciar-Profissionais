const validarFormulario = (formData) => {
  const novosErros = {};

  if (!formData.nome.trim() || !/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/.test(formData.nome)) {
    novosErros.nome = "Nome inválido.";
  }

  // Endereço
  if (
    !formData.endereco.trim() ||
    !/^[A-Za-z0-9À-ÖØ-öø-ÿ\s,.-]+$/.test(formData.endereco)
  ) {
    novosErros.endereco = "Endereço inválido.";
  }
  //bairro
  if (
    !formData.bairro.trim() ||
    !/^[A-Za-z0-9À-ÖØ-öø-ÿ\s-]+$/.test(formData.bairro)
  ) {
    novosErros.bairro = "Bairro inválido.";
  }

  // Cidade
  if (
    !formData.cidade.trim() ||
    !/^[A-Za-zÀ-ÖØ-öø-ÿ\s.-]+$/.test(formData.cidade)
  ) {
    novosErros.cidade = "Cidade inválida.";
  }
  if (!/^[A-Za-z]{2}$/.test(formData.uf)) {
    novosErros.uf = "UF inválida.";
  }

  // CEP (XXXXX-XXX)
  if (!/^\d{5}-\d{3}$/.test(formData.cep)) {
    novosErros.cep = "CEP inválido.";
  }

  // Validar CPF
  if (!formData.cpf || !/^\d{3}.\d{3}.\d{3}-\d{2}$/.test(formData.cpf)) {
    novosErros.cpf = "Digite um CPF válido";
  }
  //
  // Validar email

  if (
    !formData.email.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
  ) {
    novosErros.email = "Email deve possuir domínio.";
  }
  // Validar telefone
  if (
    !formData.telefone ||
    !/^\(\d{2}\)\s\d{4,5}\-\d{4}$/.test(formData.telefone)
  ) {
    novosErros.telefone = "Campo obrigatório.";
  }

  if (!formData.dtaNasc || !/^\d{2}\/\d{2}\/\d{4}$/.test(formData.dtaNasc)) {
    novosErros.dtaNasc = "Campo obrigatório.";
  }
  const [dia, mes, ano] = formData.dtaNasc.split("/").map(Number);
  const data = new Date(ano, mes - 1, dia);
  const hoje = new Date();

  if (
    data.getDate() !== dia ||
    data.getMonth() !== mes - 1 ||
    data.getFullYear() !== ano ||
    data > hoje
  ) {
    novosErros.dtaNasc = "Data inválida.";
  }

  if (
    !formData.dtaInicio ||
    !/^\d{2}\/\d{2}\/\d{4}$/.test(formData.dtaInicio)
  ) {
    novosErros.dtaInicio = "Campo obrigatório.";
  }
  const [diaInic, mesInic, anoInic] = formData.dtaInicio.split("/").map(Number);
  const dataInic = new Date(anoInic, mesInic - 1, diaInic);

  if (
    dataInic.getDate() !== diaInic ||
    dataInic.getMonth() !== mesInic - 1 ||
    dataInic.getFullYear() !== anoInic ||
    dataInic > hoje
  ) {
    novosErros.dtaInicio = "Data inválida.";
  }

  if (formData.escolaridade == "N") {
    novosErros.escolaridade = "Campo obrigatório.";
  }

  if (formData.vinculo == "N") {
    novosErros.vinculo = "Campo obrigatório.";
  }

  if (
    !formData.funcao.trim() ||
    !/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/.test(formData.funcao)
  ) {
    novosErros.funcao = "Campo obrigatório.";
  }

  return novosErros;
};

export default validarFormulario;
