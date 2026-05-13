import { Button, Drawer, Table, Form, Input, Popconfirm, Select, Tag } from "antd";
import { useEffect, useState } from "react";
import { AXIOS } from "../../service";

const Concorrentes = () => {
    const [open, setOpen] = useState(false);
    const [openEditar, setOpenEditar] = useState(false);
    const [concorrentes, setConcorrentes] = useState([]);
    const [formEditar] = Form.useForm();

    async function buscarConcorrentes() {
        const response = await AXIOS.get("/concorrentes")
        setConcorrentes(response.data);
    }

    async function criarConcorrente(dados) {
        await AXIOS.post("/concorrentes", dados);
        setOpen(false);
        buscarConcorrentes();   
    }

    async function editarConcorrente(dados) {
        await AXIOS.put(`/concorrentes/${dados.id}`, dados);
        setOpenEditar(false);
        buscarConcorrentes();
    }

    async function deletarConcorrente(id) {
        await AXIOS.delete(`/concorrentes/${id}`);
        buscarConcorrentes();
    }


    useEffect(() => {
        buscarConcorrentes();
    }, [])

    const columns = [
        // {
        //     title: 'Nome',
        //     dataIndex: 'name',
        //     key: 'name',
        // },
        // {
        //     title: 'Email',
        //     dataIndex: 'email',
        //     key: 'email',
        // },
        {
            title: 'Concorrente',
            render: (_, linha) => (
                <div>
                    <div className="flex items-start">
                        <div className="flex-1">
                            <h6>Nome: {linha.nome}</h6>
                            <h6>Endereço: {linha.endereco}</h6>
                        </div>
                        <Tag variant="outlined" color={linha.tipo === "Loja Física" ? "blue" : "green"}>{linha.tipo}</Tag>
                    </div>
                    <div className="flex justify-end">
                        <Button type="link" onClick={() => {
                            setOpenEditar(true);
                            formEditar.setFieldsValue(linha);
                        }}>Editar</Button>

                        <Popconfirm
                            title="Aviso:"
                            description="Deseja realmente apagar?"
                            onConfirm={() => deletarConcorrente(linha.id)}
                            okText="Sim"
                            cancelText="Não"
                        >
                            <Button type="link">Deletar</Button>
                        </Popconfirm>

                    </div>
                </div>

            ),
        },
    ];

    return (
        <div>
            <h1>Concorrentes</h1>

            <Button className="w-full! mt-2" shape="round" type="primary" onClick={() => setOpen(true)}>Adicionar Concorrente</Button>

            <Table className="mt-6" rowKey={"id"} dataSource={(concorrentes || [])} columns={columns} />

            <Drawer title="Adicionar Concorrente" closable onClose={() => setOpen(false)} open={open}>
                <Form onFinish={criarConcorrente} layout="vertical">
                    <Form.Item
                        rules={[{ required: true, message: "campo obrigatorio" }]}
                        label="Nome"
                        name="nome"
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        rules={[{ required: true, message: "campo obrigatorio" }]}
                        label="Endereço"
                        name="endereco"
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        rules={[{ required: true, message: "campo obrigatorio" }]}
                        label="Tipo"
                        name="tipo"
                    >
                        <Select
                            placeholder="Selecione o tipo"
                            options={[
                                { label: "Loja Física", value: "Loja Física" },
                                { label: "Loja Online", value: "Loja Online" },
                            ]}                        
                        />
                    </Form.Item>

                    <Button type="primary" htmlType="submit" block> Salvar </Button>
                </Form>
            </Drawer>
            <Drawer title="Editar Concorrente" closable onClose={() => setOpenEditar(false)} open={openEditar}>

                <Form onFinish={editarConcorrente} layout="vertical" form={formEditar}>
                    <Form.Item name="id" hidden><Input /></Form.Item>
                    <Form.Item
                        rules={[{ required: true, message: "campo obrigatorio" }]}
                        label="Nome"
                        name="nome"
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        rules={[{ required: true, message: "campo obrigatorio" }]}
                        label="Endereço"
                        name="endereco"
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        rules={[{ required: true, message: "campo obrigatorio" }]}
                        label="Tipo"
                        name="tipo"
                    >
                        <Select
                            placeholder="Selecione o tipo"
                            options={[
                                { label: "Loja Física", value: "Loja Física" },
                                { label: "Loja Online", value: "Loja Online" },
                            ]}                        
                        />
                    </Form.Item>
                    <Button type="primary" htmlType="submit" block> Salvar </Button>
                </Form>
            </Drawer>
        </div>
    );
}

export default Concorrentes;