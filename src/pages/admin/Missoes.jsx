import { Button, Drawer, Table, Form, Input, Popconfirm, Select, Tag, Upload } from "antd";
import { useContext, useEffect, useState } from "react";
import { AXIOS } from "../../service";
import { AdminContext } from "../../contexts/AdminContext";
import * as XLSX from 'xlsx';

const Missoes = () => {
    const [open, setOpen] = useState(false);
    const [missoes, setMissoes] = useState([]);
    const [concorrentes, setConcorrentes] = useState([]);
    const { api } = useContext(AdminContext);
    const colunasEsperadas = ['codigo', 'nome', 'preco'];

    async function buscarConcorrentes() {
        const response = await AXIOS.get("/concorrentes")
        setConcorrentes(response.data);
    }

    async function buscarMissoes() {
        const response = await AXIOS.get("/missoes")
        setMissoes(response.data);
    }

    async function criarMissoes(dados) {
        await AXIOS.post("/missoes", dados, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        setOpen(false);
        buscarMissoes();
    }

    async function deletarMissoes(id) {
        await AXIOS.delete(`/missoes/${id}`);
        buscarMissoes();
    }

    const validarArquivo = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });

                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];

                const rows = XLSX.utils.sheet_to_json(worksheet, {
                    header: 1,
                    defval: '',
                    blankrows: false
                });

                if (!rows.length) {
                    return reject('Arquivo vazio.');
                }

                const header = rows[0]
                    .map(col => String(col).trim().toLowerCase());

                const ordemCorreta =
                    header.length === colunasEsperadas.length &&
                    header.every((col, index) => col === colunasEsperadas[index]);

                if (!ordemCorreta) {
                    return reject(
                        'O cabeçalho deve ser exatamente: codigo, nome, preco.'
                    );
                }

                for (let i = 1; i < rows.length; i++) {
                    const [codigo, nome, preco] = rows[i];

                    const linhaVazia =
                        !codigo && !nome && !preco;

                    if (linhaVazia) {
                        return reject(
                            `Linha ${i + 1} está vazia.`
                        );
                    }

                    if (!codigo || !nome || preco === '') {
                        return reject(
                            `Linha ${i + 1} possui campos obrigatórios vazios.`
                        );
                    }

                    if (isNaN(Number(preco))) {
                        return reject(
                            `Linha ${i + 1}: o campo "preco" deve ser numérico.`
                        );
                    }
                }
                resolve();
            };

            reader.readAsArrayBuffer(file);
        });
    };

    useEffect(() => {
        buscarMissoes();
        buscarConcorrentes();
    }, [])

    const columns = [
       
        {
            title: 'Missões',
            render: (_, linha) => (
                <div>
                    <div className="flex items-start">
                        <div className="flex-1">
                            <h6>Nome: {linha.concorrentes.nome}</h6>
                            <h6>Produtos para coletar: {linha.missao_produto.length}</h6>
                        </div>
                        <Tag variant="outlined" color={linha.status === "Em Andamento" ? "blue" : "green"}>{linha.status}</Tag>
                    </div>
                    <div className="flex justify-end">

                        <Popconfirm
                            title="Aviso:"
                            description="Deseja realmente apagar?"
                            onConfirm={() => deletarMissoes(linha.id)}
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
            <h1>Missões</h1>

            <Button className="w-full! mt-2" shape="round" type="primary" onClick={() => setOpen(true)}>Adicionar Missões</Button>

            <Table className="mt-6" rowKey={"id"} dataSource={(missoes || [])} columns={columns} />

            <Drawer title="Adicionar Missões" closable onClose={() => setOpen(false)} open={open}>
                <Form onFinish={criarMissoes} encType="multipart/form-data" layout="vertical">
                    <Form.Item
                        rules={[{ required: true, message: "campo obrigatorio" }]}
                        label="Concorrente"
                        name="concorrenteId"
                    >
                        <Select
                            showSearch
                            placeholder="Selecione o concorrente"
                            options={concorrentes.map(concorrente => ({
                                label: concorrente.nome,
                                value: concorrente.id
                            }))}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Arquivo"
                        name={'arquivo'}
                        valuePropName="file"
                        getValueFromEvent={(e) => e.file}
                        rules={[{ required: true, message: 'Campo obrigatório' }]}
                    >
                        <Upload
                            accept=".xls,.xlsx,.csv"
                            maxCount={1}
                            beforeUpload={async (file) => {
                                try {
                                    await validarArquivo(file);
                                    api.success({ description: 'Arquivo válido!' });
                                    return false;
                                } catch (erro) {
                                    api.error({ description: erro });
                                    return Upload.LIST_IGNORE;
                                }
                            }}
                        >
                            <Button type="primary">
                                Carregar lista de produtos
                            </Button>
                        </Upload>
                    </Form.Item>
                    <Form.Item
                        rules={[{ required: true, message: "campo obrigatorio" }]}
                        label="Status"
                        name="status"
                    >
                        <Select
                            placeholder="Selecione o status"
                            options={[
                                { label: "Pendente", value: "Pendente" },
                                { label: "Concluída", value: "Concluída" },
                            ]}
                        />
                    </Form.Item>
                    <Form.Item
                        rules={[{ required: true, message: "campo obrigatorio" }]}
                        label="Observação"
                        name="observacao"
                    >
                        <Input.TextArea />
                    </Form.Item>

                    <Button type="primary" htmlType="submit" block> Salvar </Button>
                </Form>
            </Drawer>

        </div>
    );
}

export default Missoes;