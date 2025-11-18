import { useEffect, useState } from "react";

export const useApp = () => {
  const [clientes, setClientes] = useState(() => {
    return JSON.parse(localStorage.getItem("clientes")) || [];
  });
  const [filtro, setFiltro] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [form, setForm] = useState({
    nome: "",
    sobrenome: "",
    celular: "",
    cep: "",
    logradouro: "",
    bairro: "",
    cidade: "",
    uf: "",
    numero: "",
  });

  const clientesFiltrados = clientes.filter((c) =>
    c.nomeCompleto.toLowerCase().includes(filtro.toLowerCase())
  );

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleCepBlur() {
    const cep = form.cep.replace(/\D/g, "");
    if (cep.length !== 8) return;
    try {
      const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await res.json();
      if (data.erro) {
        alert("CEP não encontrado.");
        return;
      }
      setForm((prev) => ({
        ...prev,
        logradouro: data.logradouro || "",
        bairro: data.bairro || "",
        cidade: data.localidade || "",
        uf: data.uf || "",
      }));
    } catch {
      alert("Erro ao buscar o CEP.");
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const cliente = {
      nomeCompleto: `${form.nome} ${form.sobrenome}`,
      celular: form.celular,
      endereco: `${form.logradouro}, ${form.numero}, ${form.bairro}, ${form.cidade} - ${form.uf}`,
    };

    if (editIndex !== null) {
      const novos = [...clientes];
      novos[editIndex] = cliente;
      setClientes(novos);
      setEditIndex(null);
    } else {
      setClientes([...clientes, cliente]);
    }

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
    });
  }

  function editarCliente(index) {
    const cliente = clientes[index];
    const partesNome = cliente.nomeCompleto.split(" ");
    const nome = partesNome.slice(0, -1).join(" ");
    const sobrenome = partesNome.slice(-1)[0];
    const [logradouro, numero, bairro, cidadeUf] = cliente.endereco.split(", ");
    const [cidade, uf] = cidadeUf.split(" - ");

    setForm({
      nome,
      sobrenome,
      celular: cliente.celular,
      cep: "",
      logradouro,
      numero,
      bairro,
      cidade,
      uf,
    });
    setEditIndex(index);
  }

  function removerCliente(index) {
    if (window.confirm("Deseja realmente remover este cliente?")) {
      setClientes(clientes.filter((_, i) => i !== index));
      setEditIndex(null);
    }
  }

  useEffect(() => {
    localStorage.setItem("clientes", JSON.stringify(clientes));
  }, [clientes]);

  return {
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
  };
};
