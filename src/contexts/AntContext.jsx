import { ConfigProvider } from "antd";

const AntContext = ({ children }) => {
    return ( 
        <ConfigProvider 
            theme={{
                token: {
                    colorPrimary: '#F05247',
                    colorLink: '#F05247',
                },
            }}
        >
            {children}
        </ConfigProvider>
     );
}
 
export default AntContext;