
        //função 1: alternar tema claro/escuro
        function alternarTema() {
            document.body.classList.toggle("dark-mode");
        }

        //função 2: gerador de citações
        const citacoes = [
            {texto: "A simplicidade é o último grau de sofisticação.",autor: "Leonardo da vinci"},
            {texto:"Primeiro faça funcionar, depois faça melhor.", autor:"Kent beck"},
            {texto:"Detalhes fazem a diferença.", autor:"Anônimo"}
        ];

        function gerarCitacao() {
            const i = Math.floor(Math.random()* citacoes.length);
            document.getElementById("citacao").textContent ='"'+ citacoes[i].texto + '"';
            document.getElementById("autor").textContent = "-" + citacoes[i].autor;
        }

        //Ano no rodapé
        document.getElementById("ano").textContent = new Date().getFullYear();
