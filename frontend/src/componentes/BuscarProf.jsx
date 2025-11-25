import { useState } from "react";
import { Form, Button, Row, Col, Table, Modal } from "react-bootstrap";

function BuscarProf({ onChange, filtro, profissionais, onExcluir, onEditar }) {
  const [profissionalExcluir, setProfissionalExcluir] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const filtroLower = filtro.toLowerCase();

  const profissionaisFiltrados = profissionais.filter((p) => {
    const nome = String(p.nome || "").toLowerCase();
    const cpf = String(p.cpf || "");
    const vinculo = String(p.vinculo || "").toLowerCase();
    const funcao = String(p.funcao || "").toLowerCase();

    return (
      nome.includes(filtroLower) ||
      cpf.includes(filtro) ||
      vinculo.includes(filtroLower) ||
      funcao.includes(filtroLower)
    );
  });
  const editarProfissional = (profissional) => {
    onEditar(profissional);
  };

  const confirmarExclusao = (Profissional) => {
    setProfissionalExcluir(Profissional);
    setShowModal(true);
  };

  const excluirProfissional = () => {
    onExcluir(profissionalExcluir.id);
    setShowModal(false);
    setProfissionalExcluir(null);
  };
  return (
    <div className="formulario mb-4" id="buscarContainer">
      <Form>
        <Row>
          <Col md={12}>
            <p className="titulo">Buscar Profissional/Voluntário:</p>
            <div className="d-flex gap-2">
              <Form.Group className="mb-3 flex-grow-1">
                <Form.Control
                  type="text"
                  maxLength="14"
                  value={filtro}
                  onChange={onChange}
                  placeholder="Digite CPF, nome, ou função..."
                />
              </Form.Group>
            </div>
          </Col>
        </Row>
      </Form>
      <div className="overflow-x-auto">
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>CPF</th>
              <th>Nome</th>
              <th>VÍNCULO</th>
              <th>EMAIL</th>
              <th>TELEFONE</th>
              <th>ESPECIALIDADE</th>
              <th>FUNÇÃO</th>
              <th>AÇÕES</th>
            </tr>
          </thead>
          <tbody>
            {profissionaisFiltrados.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center">
                  Nenhum cadastro encontrado
                </td>
              </tr>
            ) : (
              profissionaisFiltrados.map((profissional) => (
                <tr key={profissional.cpf}>
                  <td>{profissional.cpf}</td>
                  <td>{profissional.nome}</td>
                  <td>{profissional.vinculo}</td>
                  <td>{profissional.email}</td>
                  <td>{profissional.telefone}</td>
                  <td>{profissional.especialidade}</td>
                  <td>{profissional.funcao}</td>
                  <td className="d-flex gap-2">
                    <Button
                      variant="outline-warning"
                      size="sm"
                      onClick={() => editarProfissional(profissional)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        className="bi bi-pencil-square"
                        viewBox="0 0 16 16"
                      >
                        <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                        <path d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z" />
                      </svg>
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => confirmarExclusao(profissional)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        className="bi bi-trash-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0" />
                      </svg>
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>⚠️ Confirmar Exclusão</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {profissionalExcluir && (
            <p>
              Tem certeza que deseja excluir este cadastro:
              <br />
              <strong>{profissionalExcluir.nome}</strong>
              <br />
              CPF: <strong>{profissionalExcluir.cpf}</strong>
            </p>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={excluirProfissional}>
            Confirmar Exclusão
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
export default BuscarProf;
