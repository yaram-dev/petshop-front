import { Button, Form, Input,  } from "antd";
import { useState } from "react";


const Login = () => {
    const [loading, setLoading] = useState(false);
    async function logar(dados){
        setLoading(true);
        const request = await fetch("https://petshop-back-234l.onrender.com/login", {
            method: "POST",
            headers: {      
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
        })
        setLoading(false);
        const response = await request.json();
        if(request.status !== 200){
            setLoading(false);
            return alert(response.description);
        }
        sessionStorage.setItem("token", response.token);
        window.location.href = "/admin";
    }
    return ( <div className="h-screen flex justify-center items-center">
        <Form onFinish={logar} layout="vertical"> 
            <Form.Item label="email" name="email" rules={[{required:true, message:'campo obrigatório'}]}>
                <Input type="text" />
            </Form.Item>
            <Form.Item label="senha" name="senha" rules={[{required:true, message:'campo obrigatório'}]}>
                <Input.Password type="text" />
            </Form.Item>
            <Button loading={loading} className="w-full" type="primary" htmlType="submit">Login</Button>
        </Form>
    </div> );
}
 
export default Login;