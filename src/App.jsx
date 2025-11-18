import "./App.css";
import { useApp } from "./App";

export default function App() {
  
const {
  handleSubmit, 
    form,
    handleChange,
    handleCepBlur,
    editIndex,
    setForm,
    filtro,
    setFiltro,
    clientesFiltrados,
    editarCliente,
    removerCliente
} = useApp()

  return (
    <div className="container">
      <h1>Cadastro de Clientes</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            name="nome"
            placeholder="Nome"
            value={form.nome}
            onChange={handleChange}
            required
          />
          <input
            name="sobrenome"
            placeholder="Sobrenome"
            value={form.sobrenome}
            onChange={handleChange}
            required
          />
          <input
            name="celular"
            placeholder="Celular"
            value={form.celular}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <input
            name="cep"
            placeholder="CEP"
            value={form.cep}
            onChange={handleChange}
            onBlur={handleCepBlur}
            maxLength={8}
            required
          />
          <input
            name="logradouro"
            placeholder="Logradouro"
            value={form.logradouro}
            onChange={handleChange}
            readOnly
          />
          <input
            name="bairro"
            placeholder="Bairro"
            value={form.bairro}
            onChange={handleChange}
            readOnly
          />
          <input
            name="cidade"
            placeholder="Cidade"
            value={form.cidade}
            onChange={handleChange}
            readOnly
          />
          <input
            name="uf"
            placeholder="UF"
            value={form.uf}
            onChange={handleChange}
            readOnly
          />
          <input
            name="numero"
            placeholder="Número"
            value={form.numero}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" id="btn-salvar">
            {editIndex !== null ? "Atualizar" : "Salvar"}
          </button>
          <button
            type="button"
            id="btn-apagar"
            onClick={() =>
              setForm({
                nome: "",
                sobrenome: "",
                celular: "",
                cep: "",
                logradouro: "",
                bairro: "",
                cidade: "",
                uf: "",
                numero: "",
              })
            }
          >
            Limpar
          </button>
        </div>
      </form>

      <input
        id="filtro"
        placeholder="Filtrar por nome..."
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Nome Completo</th>
            <th>Celular</th>
            <th>Endereço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {clientesFiltrados.map((cliente, index) => (
            <tr key={index}>
              <td data-label="Nome Completo">{cliente.nomeCompleto}</td>
              <td data-label="Celular">{cliente.celular}</td>
              <td data-label="Endereço">{cliente.endereco}</td>
              <td data-label="Ações">
                <button
                  className="btn-editar"
                  onClick={() => editarCliente(index)}
                >
                  ✏️ Editar
                </button>
                <button
                  className="btn-remover"
                  onClick={() => removerCliente(index)}
                >
                  ❌ Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p id="copy">&copy; FlavioNoim</p>
    </div>
  );
}
