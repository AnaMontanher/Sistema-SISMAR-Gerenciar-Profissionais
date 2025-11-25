const aplicarMascaraCPF = (valor) => {
  return (valor = valor
    .replace(/\D/g, "") // Remove tudo que for letra
    .replace(/(\d{3})(\d)/, "$1.$2") // Máscara CPF, pontos e -
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1-$2")
    .replace(/(-\d{2})(\d+?$)/, "$1"));
};

const aplicarMascaraCEP = (valor) => {
  return (valor = valor
    .replace(/\D/g, "") // Remove tudo que for letra
    .replace(/(\d{5})(\d)/, "$1-$2") // Máscara CEP
    .replace(/(\d{3})(\d+?$)/, "$1$2"));
};

const aplicarMascaraData = (valor) => {
  return (valor = valor
    .replace(/\D/g, "") // Remove tudo que for letra
    .replace(/(\d{2})(\d)/, "$1/$2")
    .replace(/(\d{2})(\d)/, "$1/$2") // Máscara Data
    .replace(/(\d{4})(\d+)/, "$1$2"));
};
const aplicarMascaraTel = (valor) => {
  return (valor = valor
    .replace(/\D/g, "") // Remove tudo que for letra
    .replace(/(\d{2})(\d)/, "($1) $2") // Máscara telefone, (xx) xxxxx-xxxx
    .replace(/(\d{5})(\d)/, "$1-$2")
    .replace(/(-\d{4})(\d+?$)/, "$1"));
};

const reverterDataParaISO = (dataDDMMYYYY) => {
  if (!dataDDMMYYYY || dataDDMMYYYY.length !== 10) return null;
  // Ex: '15/05/1990' -> ['15', '05', '1990']
  const [dia, mes, ano] = dataDDMMYYYY.split("/");
  // Retorna '1990-05-15'
  return `${ano}-${mes}-${dia}`;
};
export {
  aplicarMascaraCEP,
  aplicarMascaraCPF,
  aplicarMascaraData,
  aplicarMascaraTel,
  reverterDataParaISO,
};
