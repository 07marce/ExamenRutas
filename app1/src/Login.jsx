import {useNavigate} from 'react-router-dom';
function Login() {
    const navigate = useNavigate ();

    const llevarLogin = () => {
        navigate('/hola');
    };
    return(
        <div>
            <h2>Pagina Login</h2>
            <p>Presiona un boton para dirigirte a la pagina Home</p>
            <button onClick={llevarLogin}>Ir a Home</button>
        </div>
    )
}

export default Login;