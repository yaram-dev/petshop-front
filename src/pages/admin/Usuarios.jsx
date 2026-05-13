import { Button, Drawer, Table, Form, Input, Popconfirm } from "antd";
import { useEffect, useState } from "react";
import { AXIOS } from "../../service";

const Usuarios = () => {
    const [open, setOpen] = useState(false);
    const [openEditar, setOpenEditar] = useState(false);
    const [usuarios, setUsuarios] = useState([]);
    const [formEditar] = Form.useForm();

    async function buscarUsuarios() {
        const response = await AXIOS.get("/usuarios")
        setUsuarios(response.data);
    }

    async function criarUsuario(dados) {
        await AXIOS.post("/usuarios", dados);
        setOpen(false);
        buscarUsuarios();
    }

    async function editarUsuario(dados) {
        try {
            await AXIOS.put(`/usuarios/${dados.id}`, dados);
            setOpenEditar(false);
            buscarUsuarios();
        } catch (error) {
            alert(error.response.data.description);
        }

    }

    async function deletarUsuario(id) {
        await AXIOS.delete(`/usuarios/${id}`);
        buscarUsuarios();
    }

    useEffect(() => {
        buscarUsuarios();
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
            title: 'Usuário',
            render: (_, linha) => (
                <div>
                    <div>
                        <h6>nome: {linha.nome}</h6>
                        <h6>email: {linha.email}</h6>
                    </div>
                    <div className="flex justify-end">
                        <Button type="link" onClick={() => {
                            setOpenEditar(true);
                            formEditar.setFieldsValue(linha);
                        }}>Editar</Button>

                        <Popconfirm
                            title="Aviso:"
                            description="Deseja realmente apagar?"
                            onConfirm={() => deletarUsuario(linha.id)}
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
            <h1>Usuários</h1>

            <Button className="w-full! mt-2" shape="round" type="primary" onClick={() => setOpen(true)}>Adicionar Usuário</Button>

            <Table className="mt-6" rowKey={"id"} dataSource={(usuarios || [])} columns={columns} />

            <Drawer title="Adicionar Usuário" closable onClose={() => setOpen(false)} open={open}>

                <Form onFinish={criarUsuario} layout="vertical">
                    <Form.Item rules={[{ required: true, message: "campo obrigatorio" }]} label="Nome" name="nome"><Input />
                    </Form.Item>
                    <Form.Item rules={[{ required: true, message: "campo obrigatorio" }]} label="Email" name="email"><Input type="text" />
                    </Form.Item>
                    <Button type="primary" htmlType="submit" block> Salvar </Button>
                </Form>
            </Drawer>
            <Drawer title="Editar Usuário" closable onClose={() => setOpenEditar(false)} open={openEditar}>

                <Form onFinish={editarUsuario} layout="vertical" form={formEditar}>
                    <Form.Item name="id" hidden><Input /></Form.Item>
                    <Form.Item rules={[{ required: true, message: "campo obrigatorio" }]} label="Nome" name="nome"><Input />
                    </Form.Item>
                    <Form.Item rules={[{ required: true, message: "campo obrigatorio" }]} label="Email" name="email"><Input type="text" />
                    </Form.Item>
                    <Button type="primary" htmlType="submit" block> Salvar </Button>
                </Form>
            </Drawer>
        </div>
    );
}

export default Usuarios;