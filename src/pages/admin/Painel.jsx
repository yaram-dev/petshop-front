import { Button, Drawer, Table, Tag } from "antd";
import { useEffect, useState } from "react";
import { AXIOS } from "../../service";


const Painel = () => {
    const [open, setOpen] = useState(false);
    const [missoes, setMissoes] = useState([]);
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


                        <Button onClick={() => setOpen(true)} type="link">Ver produto</Button>
                        <Drawer title="Adicionar Concorrente" closable onClose={() => setOpen(false)} open={open}><Table className="mt-6" rowKey={"id"} dataSource={(linha.missao_produto || [])} columns={columnsProdutos} /></Drawer>


                    </div>
                </div>

            ),
        },
    ];
const columnsProdutos = [
        
        {
            title: 'Produto',
            render: (_, linha) => (
                <div>
                    <div className="flex items-start">
                        <div className="flex-1">
                            <h6>Nome: {linha.produtos.nome}</h6>
                            <h6>Preço Base: R$ {linha.produtos.preco.toFixed(2)}</h6>
                            <h6>Preço Coletado: R$ {linha.preco && linha.preco.toFixed(2)}</h6>
                        </div>
                    </div>
                   
                </div>

            ),
        },
    ];
    async function buscarMissoes() {
        const response = await AXIOS.get("/missoes")
        setMissoes(response.data);
    }
    useEffect(() => {
        buscarMissoes();
    }, [])
    return (<div>
        <h1>Missões Pendentes</h1>
        <Table className="mt-6" rowKey={"id"} dataSource={(missoes || [])} columns={columns} />

    </div>);
}

export default Painel;