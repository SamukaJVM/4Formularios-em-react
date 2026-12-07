import { useState } from "react";
import "./MyForm.css";

const MyForm = ({ user }) => {
    /* 3 - gerencimento de valores */
    /* 6 - Controlled inputs */
    const [name, setName] = useState(user ? user.name : "");
    const [email, setEmail] = useState(user ? user.email : "");
    const [bio, setBio] = useState(user ? user.bio : "");
    const [role, setRole] = useState(user ? user.role : "");

    const handleName = (e) => {
        setName(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Enviando form");
        console.log(name, email, bio, role);

        /* 7 - limpar form */
        setName("");
        setEmail("");
        setBio("");
        setRole("");
    };

    return (
        <>
            {/* 1 - criacao form */}
            <form onSubmit={handleSubmit}> {/* 1 - Envio de form */}
                <div>
                    <label htmlFor="name">Nome</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Digite o seu nome"
                        onChange={handleName}
                        value={name} />
                </div>
                {/* 2 - label envovendo o input */}
                <label>
                    <span>E-mail</span>
                    <input type="email"
                        name="email"
                        placeholder="Digite o seu email"
                        onChange={(e) => setEmail(e.target.value)}
                        value={email} />  {/* 3 - Alteração de state inline */}
                </label>
                {/* 8 - textarea */}
                <label>
                    Bio:
                    <textarea
                        name="bio"
                        placeholder="Descrição do usuário"
                        onChange={(e) => setBio(e.target.value)}
                        value={bio}
                    ></textarea>
                </label>
                {/* 9 - select */}
                <label>
                    <span>Função no sistema</span>
                    <select name="role" onChange={(e) => setRole(e.target.value)} value={role}>
                        <option value="user">Usuário</option>
                        <option value="editor">Editor</option>
                        <option value="admin">Admin</option>
                    </select>
                </label>
                <input type="submit" value="Enviar" />
            </form>
        </>
    )

}

export default MyForm;
