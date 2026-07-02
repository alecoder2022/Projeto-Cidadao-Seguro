const  express = require("express");
const path = require("path");

const {Cidadao, Agente, Bairro, Ocorrencia} = require("./models/classes");

const app = express();
const porta = 3000; // Porta do servidor node.js

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "views")));


// PEGA DADOS DO FORMULÁRIO "CIDADÃO"
app.post("/cadastrar-cidadao", (req, res) => {
    
    const { nome, cpf, email, telefone, endereco, data_nascimento } = req.body;

    const cidadao = new Cidadao(nome, cpf, email, telefone, endereco, data_nascimento);

    console.log(req.body);

    cidadao.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar cidadão:", erro);
            return res.send("Erro ao cadastrar cidadão.");
        };
        res.redirect("/");
        
    });
});

// PEGA DADOS DO FORMULÁRIO "AGENTE"
app.post("/cadastrar-agente", (req, res) => {
    
    const { nome, cpf, email, telefone, matricula, cargo, turno } = req.body;

    const agente = new Agente(nome, cpf, email, telefone, matricula, cargo, turno);

    console.log(req.body);

    agente.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar agente:", erro);
            return res.send("Erro ao cadastrar agente.");
        };
        res.redirect("/");
        
    });
});

// PEGA DADOS DO FORMULÁRIO "BAIRRO"
app.post("/cadastrar-bairro", (req, res) => {
    
    const { nome_bairro, zona, populacao_estimada, observacoes } = req.body;

    const bairro = new Bairro(nome_bairro, zona, populacao_estimada, observacoes);

    console.log(req.body);

    bairro.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar bairro:", erro);
            return res.send("Erro ao cadastrar bairro.");
        };
        res.redirect("/");
        
    });
});

// PEGA DADOS DO FORMULÁRIO "OCORRÊNCIA"
app.post("/cadastrar-ocorrencia", (req, res) => {
    
    const { id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, status_ocorrencia } = req.body;

    const ocorrencia = new Ocorrencia(id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, status_ocorrencia);

    console.log(req.body);

    ocorrencia.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar ocorrencia:", erro);
            return res.send("Erro ao cadastrar ocorrencia.");
        };
        res.redirect("/");
        
    });
});


app.get("/", (req, res) => {
    Cidadao.listar((erro, cidadaos) => {
        Agente.listar((erro, agentes) => {
            Bairro.listar((erro, bairros) => {
                if (erro) {
                    return res.send("Erro ao carregar dados");
                }

                res.render("index", {
                    cidadaos,
                    agentes,
                    bairros
                });
            });
        });
    });
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});