// RELÓGIO
function updateTime(){

    const now = new Date();

    document.getElementById("clock").innerText =
    now.toLocaleTimeString([],{
        hour:'2-digit',
        minute:'2-digit'
    });

}

setInterval(updateTime,1000);

updateTime();

// RESPOSTAS
// BASE DE CONHECIMENTO
const brain = [

{
keys:["oi","olá","ola","bom dia","boa tarde","boa noite"],
resp:"👋 Olá! Seja bem-vindo à Metalúrgica Tech. Como posso ajudar você hoje?"
},

{
keys:["quem é voce","quem é você","seu nome"],
resp:"🤖 Sou o MetalBot, assistente virtual da Metalúrgica Tech especializado em soluções industriais e metalúrgicas."
},

{
keys:["orcamento","orçamento","valor","preço","cotação"],
resp:"💰 Para orçamento envie seu desenho técnico, medidas ou projeto para:<br><br><strong>vendas@metalurgicatech.com.br</strong><br><br>Informações como material, espessura e quantidade ajudam a agilizar a cotação."
},

{
keys:["prazo","entrega","demora"],
resp:"📅 Nosso prazo médio de fabricação varia entre 15 e 20 dias úteis dependendo do volume e complexidade do projeto."
},

{
keys:["materiais","metais","material"],
resp:"🔩 Trabalhamos com diversos materiais industriais como:<br><br>• aço carbono<br>• aço inox<br>• alumínio<br>• galvanizado<br>• cobre"
},

{
keys:["inox","aço inox"],
resp:"✨ O aço inox possui alta resistência à corrosão e excelente acabamento. Trabalhamos principalmente com inox 304 e 316."
},

{
keys:["inox 304"],
resp:"🧪 O inox 304 é o mais utilizado no mercado. Possui ótima resistência à corrosão e excelente custo-benefício."
},

{
keys:["inox 316"],
resp:"🌊 O inox 316 possui maior resistência química e à maresia, sendo indicado para áreas litorâneas e industriais agressivas."
},

{
keys:["aço carbono"],
resp:"⚙️ O aço carbono é amplamente utilizado na indústria devido à sua resistência mecânica e ótimo custo-benefício."
},

{
keys:["aluminio","alumínio"],
resp:"🛩️ O alumínio é um material leve, resistente à corrosão e muito utilizado em estruturas, peças técnicas e acabamentos."
},

{
keys:["cobre"],
resp:"⚡ O cobre possui excelente condução elétrica e térmica, sendo muito utilizado em componentes elétricos e industriais."
},

{
keys:["laser","corte laser","corte"],
resp:"🔥 Realizamos corte laser CNC de alta precisão em chapas metálicas com excelente acabamento e baixa tolerância."
},

{
keys:["dobra","dobradeira","dobramento"],
resp:"📐 Trabalhamos com dobradeiras CNC para fabricação de peças técnicas e estruturas metálicas."
},

{
keys:["solda","mig","tig"],
resp:"🔥 Utilizamos processos de solda MIG e TIG profissionais para garantir resistência e acabamento de alta qualidade."
},

{
keys:["usinagem","cnc"],
resp:"🛠️ Realizamos usinagem CNC com alta precisão para fabricação de componentes industriais."
},

{
keys:["pintura","eletrostatica","eletrostática"],
resp:"🎨 Trabalhamos com pintura eletrostática a pó oferecendo excelente acabamento e proteção anticorrosiva."
},

{
keys:["espessura","chapas"],
resp:"📏 Trabalhamos com diversas espessuras de chapas metálicas conforme a necessidade do projeto."
},

{
keys:["valor do aço","preço do aço"],
resp:"📈 O valor do aço pode variar conforme mercado, espessura, tipo do material e quantidade solicitada. Consulte nossa equipe para uma cotação atualizada."
},

{
keys:["valor do inox","preço do inox"],
resp:"📈 O inox possui variação constante de mercado dependendo da liga, espessura e acabamento. Solicite um orçamento atualizado."
},

{
keys:["frete","entrega brasil"],
resp:"🚚 Realizamos entregas para todo o Brasil via transportadora parceira."
},

{
keys:["quantidade minima","pedido minimo","lote minimo"],
resp:"📦 Trabalhamos tanto com peças unitárias quanto produção em escala dependendo do projeto."
},

{
keys:["contato","telefone","whatsapp"],
resp:"📞 Entre em contato conosco:<br><br>Telefone: (11) 4002-8922<br>WhatsApp: (11) 99999-9999"
},

{
keys:["email","e-mail"],
resp:"📧 Nosso e-mail comercial é:<br><br><strong>vendas@metalurgicatech.com.br</strong>"
},

{
keys:["horario","horário","funcionamento"],
resp:"⏰ Nosso atendimento funciona de segunda a sexta das 07:30 às 17:30."
},

{
keys:["endereco","endereço","localizacao"],
resp:"📍 Estamos localizados na Rua Industrial, 500."
},

{
keys:["empresa","metalurgica","sobre"],
resp:"🏭 A Metalúrgica Tech atua no setor industrial oferecendo soluções em corte laser, dobra CNC, solda, usinagem e fabricação metálica."
},

{
keys:["qualidade","certificado","normas"],
resp:"✅ Seguimos padrões industriais de qualidade para garantir precisão, resistência e excelente acabamento em nossos serviços."
},

{
keys:["obrigado","valeu","agradecido"],
resp:"😊 Nós que agradecemos pelo contato! Estou à disposição caso precise de mais informações."
},

{
keys:["tchau","até mais"],
resp:"👋 Obrigado pelo contato. Será um prazer ajudar no seu próximo projeto industrial."
}

];

// ELEMENTOS
const chatWindow = document.getElementById("chat-window");

const input = document.getElementById("user-input");

const sendBtn = document.getElementById("send-btn");

// TELAS
function entrarChat(){

    document.getElementById("home-screen").style.display = "none";

    document.getElementById("chat-container").style.display = "flex";

}

function voltarHome(){

    document.getElementById("chat-container").style.display = "none";

    document.getElementById("home-screen").style.display = "flex";

}

// ABRIR FUNÇÃO DIRETA
function openFeature(type){

    entrarChat();

    setTimeout(() => {

        if(type === "orcamento"){
            quickSend("orçamento");
        }

        if(type === "serviços"){
            quickSend("serviços");
        }

        if(type === "materiais"){
            quickSend("materiais");
        }

        if(type === "contato"){
            quickSend("contato");
        }

    },300);

}

// CHIPS
function quickSend(text){

    input.value = text;

    sendMessage();

}

// ADICIONAR MSG
function addMessage(text,type){

    const div = document.createElement("div");

    div.classList.add("msg",type);

    div.innerHTML = text;

    chatWindow.appendChild(div);

    chatWindow.scrollTop = chatWindow.scrollHeight;

}

// LOADING
function typingEffect(){

    const div = document.createElement("div");

    div.classList.add("msg","bot");

    div.id = "typing";

    div.innerHTML = "⌛ Digitando...";

    chatWindow.appendChild(div);

    chatWindow.scrollTop = chatWindow.scrollHeight;

}

// IA LOCAL
function getBotResponse(message){

    const msg = message.toLowerCase();

    for(let item of brain){

        for(let key of item.keys){

            if(msg.includes(key)){

                return item.resp;

            }

        }

    }

    return `
    🤖 Não encontrei uma resposta específica.<br><br>

    Você pode perguntar sobre:<br><br>

    • orçamento<br>
    • corte laser<br>
    • solda<br>
    • materiais<br>
    • usinagem<br>
    • contato
    `;
}

// ENVIAR
function sendMessage(){

    const text = input.value.trim();

    if(text === "") return;

    addMessage(text,"user");

    input.value = "";

    typingEffect();

    setTimeout(()=>{

        const typing = document.getElementById("typing");

        if(typing){

            typing.remove();

        }

        const response = getBotResponse(text);

        addMessage(response,"bot");

    },800);

}

// EVENTOS
sendBtn.addEventListener("click",sendMessage);

input.addEventListener("keypress",(e)=>{

    if(e.key === "Enter"){

        sendMessage();

    }

});

navigator.vibrate(40);