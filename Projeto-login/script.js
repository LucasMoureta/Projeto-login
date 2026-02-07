//TELA DE LOGUIN
const botaoEntrar = document.querySelector('#btn-entrar');

if(botaoEntrar){
    botaoEntrar.addEventListener('click', () => {

        const inputEmail = document.querySelector('input[type="email"]').value;
        const inputSenha = document.querySelector('input[type="password"]').value;
        
        if(inputEmail === "" && inputSenha ===""){
            alert("Preencha todos os campos!") 
            return;  
        } else if(inputEmail === ""){
            alert("Por favor, digite o email!")
            return;
        } else if(inputSenha === "") {
            alert("Por favor, digite a senha!")
            return;
        } else {
            alert("Sucesso!")
        }
        window.location.href = "welcome.html";
    })
}

//TELA DE CADASTRO
const botaoCadastrar = document.querySelector('#btn-cadastrar');

if(botaoCadastrar){
    botaoCadastrar.addEventListener('click', () => {

        const  nome = document.querySelector('#nome').value;
        const  email = document.querySelector('#emailCadastro').value;
        const  senha = document.querySelector('#senhaCadastro').value;
        const confirmar = document.querySelector('#confirmar-Senha').value; 

        if(nome === "" && email === "" && senha === "" && confirmar ===""){
            alert("Preencha todos os campos!")
            return;
        } else if(nome === ""){
            alert("Por favor, digite seu nome!")
            return;
        } else if(email === ""){
            alert("Por favor, digite o seu email!")
            return;
        } else if(senha === ""){
            alert("Por favor, digite a senha!")
            return;
        } else if(confirmar === ""){
            alert("Por favor, confirme a senha!")
            return;
        } else if(senha != confirmar){
            alert("As senhas não coincidem")
            return;
        } else if(confirmar != senha){
            alert("As senhas não coincidem")
            return;
        } else {
            alert("Cadastrado com sucesso!")
        }
        window.location.href = "login.html";
    })
}




