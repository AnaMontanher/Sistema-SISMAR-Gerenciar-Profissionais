import { useState, useRef, useEffect } from "react";
import { Container, Form, Button, Row, Col } from "react-bootstrap";
import "./GerenciarProfVol.css";
import validarFormulario from "./validacoes";
import ProfService from "../services/ProfService";
import BuscarProf from "./BuscarProf";
import Alerta from "./Alerta";
import {
  aplicarMascaraCEP,
  aplicarMascaraCPF,
  aplicarMascaraData,
  aplicarMascaraTel,
  reverterDataParaISO,
} from "./mascaras";

function GerenciarProfVol() {
  const [profissionais, setProfissionais] = useState([]);
  const [filtro, setFiltro] = useState("");
  const [erros, setErros] = useState({});
  const [editando, setEditando] = useState(false);
  const [profEditando, setProfEditando] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mensagem, setMensagem] = useState({ tipo: "", texto: "" });
  const [formData, setFormData] = useState({
    id: 0,
    nome: "",
    cpf: "",
    email: "",
    telefone: "",
    genero: "N",
    estCivil: "N",
    escolaridade: "N",
    endereco: "",
    bairro: "",
    cidade: "",
    uf: "",
    cep: "",
    dtaNasc: "",
    dtaInicio: "",
    especialidade: "",
    funcao: "",
    vinculo: "N",
    registro: "",
  });
  const alertaRef = useRef(null);

  function resetForm() {
    setFormData({
      id: 0,
      nome: "",
      cpf: "",
      email: "",
      telefone: "",
      genero: "N",
      estCivil: "N",
      escolaridade: "N",
      endereco: "",
      bairro: "",
      cidade: "",
      uf: "",
      cep: "",
      dtaNasc: "",
      dtaInicio: "",
      especialidade: "",
      funcao: "",
      vinculo: "N",
      registro: "",
    });
    setErros({});
  }

  // Carregar ao montar componente
  useEffect(() => {
    if (mensagem.texto) {
      const timer = setTimeout(() => {
        setMensagem({ tipo: "", texto: "" });
      }, 4000);

      return () => clearTimeout(timer);
    }

    carregarProfissionais();
  }, [mensagem]);

  //Máscaras - campos

  const handleCPFChange = async (e) => {
    const cpfFormatado = aplicarMascaraCPF(e.target.value);
    setFormData((prev) => ({ ...prev, cpf: cpfFormatado }));

    const cpfNumeros = cpfFormatado.replace(/\D/g, "");

    if (cpfNumeros.length === 11) {
      const existente = await ProfService.buscarPorCPF(cpfFormatado);

      if (existente) {
        setFormData(existente);
      }
    }
  };
  //aplicando máscara
  const handleCEPChange = (e) => {
    const CEPFormatado = aplicarMascaraCEP(e.target.value);
    setFormData({ ...formData, cep: CEPFormatado });
  };
  const handleDataChange = (e) => {
    const dataFormatada = aplicarMascaraData(e.target.value);
    setFormData({ ...formData, dtaNasc: dataFormatada });
  };
  const handleInicioChange = (e) => {
    const dataFormatada = aplicarMascaraData(e.target.value);
    setFormData({ ...formData, dtaInicio: dataFormatada });
  };
  const handleTelChange = (e) => {
    const telFormatado = aplicarMascaraTel(e.target.value);
    setFormData({ ...formData, telefone: telFormatado });
  };

  const handleEditarProf = (profissional) => {
    const formatarData = (dataIso) => {
      if (!dataIso) return "";
      const data = new Date(dataIso);

      const dia = String(data.getUTCDate()).padStart(2, "0");
      const mes = String(data.getUTCMonth() + 1).padStart(2, "0"); // Mês começa do 0
      const ano = data.getUTCFullYear();

      return `${dia}/${mes}/${ano}`;
    };
    setFormData({
      id: profissional.id ?? 0,
      nome: profissional.nome ?? "",
      cpf: profissional.cpf ?? "",
      email: profissional.email ?? "",
      telefone: profissional.telefone ?? "",
      genero: profissional.genero ?? "N",
      estCivil: profissional.estCivil ?? "N",
      escolaridade: profissional.escolaridade ?? "N",
      endereco: profissional.endereco ?? "",
      bairro: profissional.bairro ?? "",
      cidade: profissional.cidade ?? "",
      uf: profissional.uf ?? "",
      cep: profissional.cep ?? "",
      dtaNasc: formatarData(profissional.dtaNasc),
      dtaInicio: formatarData(profissional.dtaInicio),
      especialidade: profissional.especialidade ?? "N",
      funcao: profissional.funcao ?? "",
      vinculo: profissional.vinculo ?? "N",
      registro: profissional.registro ?? "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    setEditando(true);
    setProfEditando(profissional);
    setErros([]);
  };

  // FILTRAR
  const handleFiltro = async (termo) => {
    setFiltro(termo);
    if (termo) {
      const filtrados = await ProfService.filtrar(termo);
      setProfissionais(filtrados);
    } else {
      await carregarProfissionais();
    }
  };
  //CARREGAR DADOS
  const carregarProfissionais = async () => {
    setLoading(true);
    try {
      const dados = await ProfService.listarTodos();
      setProfissionais(dados);
    } catch (error) {
      console.error("Erro ao carregar profissionais:", error);
    } finally {
      setLoading(false);
    }
  };
  //EXCLUIR
  const excluirProfissional = async (cpf) => {
    try {
      await ProfService.excluir(cpf);
      await carregarProfissionais();
      setMensagem({ tipo: "success", texto: "Exclusão concluída!" });
    } catch (error) {
      setMensagem({ tipo: "danger", texto: "Erro ao excluir" });
    }
  };

  //GRAVAR
  const handleSubmit = async (e) => {
    e.preventDefault();
    const erros = validarFormulario(formData);

    if (Object.keys(erros).length > 0) {
      setErros(erros);
      return;
    }

    setErros({});
    let dadosParaSalvar = { ...formData };
    // 2. CONVERTER DATAS para o formato esperado pelo backend (AAAA-MM-DD
    dadosParaSalvar.dtaNasc = reverterDataParaISO(formData.dtaNasc);
    dadosParaSalvar.dtaInicio = reverterDataParaISO(formData.dtaInicio); // FIM DA CONVERSÃO DE DATA

    try {
      let profissionalSalvo;
      if (!formData.id || formData.id === 0) {
        // CREATE
        profissionalSalvo = await ProfService.salvar(dadosParaSalvar);
        setProfissionais((prevProfissionais) => [
          ...prevProfissionais,
          profissionalSalvo,
        ]);
      } else {
        // atualiza
        profissionalSalvo = await ProfService.salvar(dadosParaSalvar);
        setProfissionais((prevProfissionais) =>
          prevProfissionais.map((p) =>
            p.id === profissionalSalvo.id ? profissionalSalvo : p
          )
        );
      }
      setMensagem({
        tipo: "success",
        texto: "Profissional salvo com sucesso.",
      });
      resetForm();
    } catch (error) {
      setMensagem({ tipo: "danger", texto: "Erro ao salvar." });
    }
  };

  return (
    <Container>
      {" "}
      <h2>Gerenciar Profissional/Voluntário:</h2>
      <Form className="mb-4" onSubmit={handleSubmit}>
        <div className="formulario">
          <p className="titulo">Dados Pessoais </p>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Nome Completo*:</Form.Label>
                <Form.Control
                  type="text"
                  maxLength="100"
                  value={formData.nome}
                  isInvalid={!!erros.nome}
                  onChange={(e) =>
                    setFormData({ ...formData, nome: e.target.value })
                  }
                  placeholder="Digite o seu nome completo."
                />
                <Form.Control.Feedback type="invalid">
                  {erros.nome}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group className="mb-3">
                <Form.Label>CPF*:</Form.Label>
                <Form.Control
                  type="text"
                  maxLength="14"
                  value={formData.cpf}
                  onChange={handleCPFChange}
                  isInvalid={!!erros.cpf}
                  placeholder="000.000.000-00"
                />
                <Form.Control.Feedback type="invalid">
                  {erros.cpf}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={3}>
              <Form.Group className="mb-3">
                <Form.Label>Data de Nascimento*:</Form.Label>
                <Form.Control
                  placeholder="___/___/_____"
                  type="text"
                  min="1900-01-01"
                  maxLength="10"
                  value={formData.dtaNasc}
                  onChange={handleDataChange}
                  isInvalid={!!erros.dtaNasc}
                />
                <Form.Control.Feedback type="invalid">
                  {erros.dtaNasc}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Email*:</Form.Label>
                <Form.Control
                  type="text"
                  maxLength="100"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  isInvalid={!!erros.email}
                  placeholder="Digite o seu melhor E-mail."
                />
                <Form.Control.Feedback type="invalid">
                  {erros.email}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={3}>
              <Form.Group className="mb-3">
                <Form.Label>Telefone*:</Form.Label>
                <Form.Control
                  type="text"
                  maxLength="15"
                  value={formData.telefone}
                  onChange={handleTelChange}
                  isInvalid={!!erros.telefone}
                  placeholder="(XX) XXXXX-XXXX"
                />
                <Form.Control.Feedback type="invalid">
                  {erros.telefone}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group className="mb-3">
                <Form.Label>Estado Civil:</Form.Label>
                <Form.Select
                  aria-label="Estado civil"
                  value={formData.estCivil}
                  onChange={(e) =>
                    setFormData({ ...formData, estCivil: e.target.value })
                  }
                >
                  <option value="N">Selecione uma opção</option>
                  <option value="Solteiro(a)">Solteiro(a)</option>
                  <option value="Casado(a)">Casado(a)</option>
                  <option value="Divorciado(a)">Divorciado(a)</option>
                  <option value="União Estável">União Estável</option>
                  <option value="Outro">Outro</option>
                </Form.Select>{" "}
              </Form.Group>
            </Col>
            <Col md={2}>
              <Form.Group className="mb-3">
                <Form.Label>Gênero:</Form.Label>
                <Form.Select
                  aria-label="genero"
                  value={formData.genero}
                  onChange={(e) =>
                    setFormData({ ...formData, genero: e.target.value })
                  }
                >
                  <option value="S">Selecione uma opção</option>
                  <option value="F">Feminino</option>
                  <option value="M">Masculino</option>
                  <option value="O">Outro</option>{" "}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={12}>
              <Form.Group className="mb-3">
                <Form.Label>Endereço*:</Form.Label>
                <Form.Control
                  type="text"
                  maxLength="200"
                  value={formData.endereco}
                  onChange={(e) =>
                    setFormData({ ...formData, endereco: e.target.value })
                  }
                  isInvalid={!!erros.endereco}
                  placeholder="Insira o endereço e número de residência."
                />
                <Form.Control.Feedback type="invalid">
                  {erros.endereco}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Bairro*:</Form.Label>
                <Form.Control
                  type="text"
                  maxLength="200"
                  value={formData.bairro}
                  onChange={(e) =>
                    setFormData({ ...formData, bairro: e.target.value })
                  }
                  isInvalid={!!erros.bairro}
                  placeholder="Bairro, Conjunto Habitacional..."
                />
                <Form.Control.Feedback type="invalid">
                  {erros.bairro}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group className="mb-3">
                <Form.Label>Cidade*:</Form.Label>
                <Form.Control
                  type="text"
                  maxLength="200"
                  value={formData.cidade}
                  onChange={(e) =>
                    setFormData({ ...formData, cidade: e.target.value })
                  }
                  isInvalid={!!erros.cidade}
                  placeholder="Informe a cidade que reside."
                />
                <Form.Control.Feedback type="invalid">
                  {erros.cidade}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={2}>
              <Form.Group className="mb-3">
                <Form.Label>UF*:</Form.Label>
                <Form.Control
                  type="text"
                  maxLength="2"
                  value={formData.uf}
                  onChange={(e) =>
                    setFormData({ ...formData, uf: e.target.value })
                  }
                  isInvalid={!!erros.uf}
                />
                <Form.Control.Feedback type="invalid">
                  {erros.uf}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group className="mb-3">
                <Form.Label>CEP*:</Form.Label>
                <Form.Control
                  type="text"
                  maxLength="9"
                  value={formData.cep}
                  onChange={handleCEPChange}
                  isInvalid={!!erros.cep}
                  placeholder="Informe o CEP."
                />
                <Form.Control.Feedback type="invalid">
                  {erros.cep}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
          <hr className="mt-4 mb-4" />
          <p className="titulo">Dados Profissionais </p>
          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Vínculo*:</Form.Label>
                <Form.Select
                  aria-label="Vínculo com a entidade"
                  value={formData.vinculo}
                  isInvalid={!!erros.vinculo}
                  onChange={(e) =>
                    setFormData({ ...formData, vinculo: e.target.value })
                  }
                >
                  <option value="N">Selecione uma opção</option>
                  <option value="Profissional">Profissional</option>
                  <option value="Voluntário">Voluntário</option>
                  <option value="Outro">Outro</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {erros.vinculo}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Escolaridade*:</Form.Label>
                <Form.Select
                  aria-label="Escolaridade do profissional/voluntário"
                  value={formData.escolaridade}
                  onChange={(e) =>
                    setFormData({ ...formData, escolaridade: e.target.value })
                  }
                  isInvalid={!!erros.escolaridade}
                >
                  <option value="N">Selecione uma opção</option>
                  <option value=" Ensino Fundamental Incompleto">
                    Ensino Fundamental Incompleto
                  </option>
                  <option value=" Ensino Fundamental Completo">
                    Ensino Fundamental Completo
                  </option>
                  <option value="Ensino Médio Incompleto">
                    Ensino Médio Incompleto
                  </option>
                  <option value="Ensino Médio Completo">
                    Ensino Médio Completo
                  </option>
                  <option value="Ensino Superior Incompleto">
                    Ensino Superior Incompleto
                  </option>
                  <option value="Ensino Superior Completo">
                    Ensino Superior Completo
                  </option>
                  <option value="Pós-Graduação">Pós-Graduação</option>
                  <option value="Outro">Outro</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {erros.escolaridade}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Especialidade:</Form.Label>
                <Form.Select
                  aria-label="Especialidade do profissional/voluntário"
                  value={formData.especialidade}
                  onChange={(e) =>
                    setFormData({ ...formData, especialidade: e.target.value })
                  }
                >
                  <option value="N">Selecione uma opção</option>
                  <option value="Assistente Social">Assistência Social</option>
                  <option value="Psicólogo(a)">Psicologia</option>
                  <option value="Esp. da Saúde">Esp. da Saúde</option>
                  <option value="Esp. da Saúde">Esp. da Educação</option>
                  <option value="Outro">Outro</option>
                </Form.Select>
              </Form.Group>
            </Col>{" "}
          </Row>
          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Função*:</Form.Label>
                <Form.Control
                  type="text"
                  maxLength="100"
                  placeholder="Auxiliar Administrativo"
                  value={formData.funcao}
                  onChange={(e) =>
                    setFormData({ ...formData, funcao: e.target.value })
                  }
                  isInvalid={!!erros.funcao}
                />
                <Form.Control.Feedback type="invalid">
                  {erros.funcao}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Data de Início*:</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="___/___/_____"
                  min="1900-01-01"
                  maxLength="10"
                  value={formData.dtaInicio}
                  onChange={handleInicioChange}
                  isInvalid={!!erros.dtaInicio}
                />
                <Form.Control.Feedback type="invalid">
                  {erros.dtaInicio}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Registro Profissional:</Form.Label>
                <Form.Control
                  type="text"
                  maxLength="10"
                  placeholder="111.111"
                  value={formData.registro}
                  onChange={(e) =>
                    setFormData({ ...formData, registro: e.target.value })
                  }
                />
              </Form.Group>
            </Col>
          </Row>{" "}
          <div className="d-flex gap-2 justify-content-end" id="buttons">
            <Button
              id="btnReset"
              className="btn"
              onClick={resetForm}
              variant="outline-secondary"
              type="button"
            >
              Limpar
            </Button>
            <Button
              id="btnCadastrar"
              className="btn mb-2"
              variant="dark"
              type="submit"
            >
              Salvar{" "}
            </Button>
          </div>
        </div>{" "}
        <div ref={alertaRef}></div>
      </Form>{" "}
      <Alerta tipo={mensagem.tipo} texto={mensagem.texto}></Alerta>
      <BuscarProf
        onChange={(e) => {
          e.preventDefault();
          setFiltro(e.target.value);
        }}
        filtro={filtro}
        profissionais={profissionais}
        onExcluir={excluirProfissional}
        onEditar={handleEditarProf}
      ></BuscarProf>
    </Container>
  );
}
export default GerenciarProfVol;
