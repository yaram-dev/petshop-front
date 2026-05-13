import { Button, Drawer, Table, Form, Input, Popconfirm, Select, Tag } from "antd";
import { useEffect, useState } from "react";
import { AXIOS } from "../../service";

const Produtos = () => {
    const [open, setOpen] = useState(false);
    const [openEditar, setOpenEditar] = useState(false);
    const [produtos, setProdutos] = useState([]);
    const [formEditar] = Form.useForm();

    async function buscarProdutos() {
        const response = await AXIOS.get("/produtos")
        setProdutos(response.data);
    }

    async function criarProduto(dados) {
        await AXIOS.post("/produtos", dados);
        setOpen(false);
        buscarProdutos();
    }

    async function editarProduto(dados) {
        await AXIOS.put(`/produtos/${dados.id}`, dados);
        setOpenEditar(false);
        buscarProdutos();
    }

    async function deletarProduto(id) {
        await AXIOS.delete(`/produtos/${id}`);
        buscarProdutos();
    }


    useEffect(() => {
        buscarProdutos();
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
            title: 'Produto',
            render: (_, linha) => (
                <div>
                    <div className="flex items-start">
                        <div className="flex-1">
                            <h6>Nome: {linha.nome}</h6>
                            <h6>Preço Base: {linha.precoBase}</h6>
                            <h6>Preço Coletado: {linha.precoColetado}</h6>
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
                            onConfirm={() => deletarProduto(linha.id)}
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
            <h1>Produtos</h1>

            <Button className="w-full! mt-2" shape="round" type="primary" onClick={() => setOpen(true)}>Adicionar Produto</Button>

            <Table className="mt-6" rowKey={"id"} dataSource={(produtos || [])} columns={columns} />

            <Drawer title="Adicionar Produto" closable onClose={() => setOpen(false)} open={open}>
                <Form onFinish={criarProduto} layout="vertical">
                    <Form.Item
                        rules={[{ required: true, message: "campo obrigatorio" }]}
                        label="Nome"
                        name="nome"
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        rules={[{ required: true, message: "campo obrigatorio" }]}
                        label="Preço Base"
                        name="precoBase"
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        rules={[{ required: true, message: "campo obrigatorio" }]}
                        label="Preço Coletado"
                        name="precoColetado"
                    >
                        <Input type="number" />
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
            <Drawer title="Editar Produto" closable onClose={() => setOpenEditar(false)} open={openEditar}>

                <Form onFinish={editarProduto} layout="vertical" form={formEditar}>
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
                        label="Preço Base"
                        name="precoBase"
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        rules={[{ required: true, message: "campo obrigatorio" }]}
                        label="Preço Coletado"
                        name="precoColetado"
                    >
                        <Input type="number" />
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

export default Produtos;