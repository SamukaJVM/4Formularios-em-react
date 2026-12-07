import "./MyForm.css";

const MyForm = () => {
    return (
        <>
            {/* 1 - criacao form */}
            <form>
                <div>
                    <label htmlFor="name">Nome</label>
                    <input type="text" name="name" placeholder="Digite o seu nome" />
                </div>
                {/* 2 - label envovendo o input */}
                <label>
                    <span>E-mail</span>
                    <input type="email" name="email" placeholder="Digite o seu email" />
                </label>
                <input type="submit" value="Enviar" />
            </form>
        </>
    )

}

export default MyForm;