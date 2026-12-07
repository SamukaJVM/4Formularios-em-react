import { useState } from "react";
import "./MyForm.css";

const MyForm = () => {
    /* 3 - gerencimento de valores */
    const [name, setName] = useState();
    const [email, setEmail] = useState();

    const handleName = (e) => {
        setName(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Enviando form");
        console.log(name, email);
    };

    return (
        <>
            {/* 1 - criacao form */}
            <form onSubmit={handleSubmit}> {/* 1 - Envio de form */}
                <div>
                    <label htmlFor="name">Nome</label>
                    <input type="text" name="name" placeholder="Digite o seu nome" onChange={handleName} />
                </div>
                {/* 2 - label envovendo o input */}
                <label>
                    <span>E-mail</span>
                    <input type="email" name="email" placeholder="Digite o seu email" onChange={(e) => setEmail(e.target.value)} />  {/* 3 - Alteração de state inline */}
                </label>
                <input type="submit" value="Enviar" />
            </form>
        </>
    )

}

export default MyForm;
