// 🐕 PetShop Amigo Fiel - Arquivo de Configuração
// Centralize aqui todas as informações que precisam ser personalizadas

const PETSHOP_CONFIG = {
    // ===== INFORMAÇÕES BÁSICAS =====
    nome: "Amigo Fiel",
    slogan: "PetShop & Veterinário",
    descricao: "Cuidando do seu pet com amor, carinho e profissionalismo desde 2019. Seu companheiro merece o melhor!",
    
    // ===== CONTATOS =====
    telefone: "5511999999999", // Formato: código do país + DDD + número
    telefoneFormatado: "(11) 99999-9999",
    email: "contato@amigofiel.com",
    endereco: "Rua das Flores, 123 - Centro",
    cidade: "São Paulo",
    estado: "SP",
    cep: "01234-567",
    
    // ===== HORÁRIOS DE FUNCIONAMENTO =====
    horarios: {
        semana: "Seg-Sex: 8h às 18h",
        sabado: "Sáb: 8h às 16h",
        domingo: "Dom: Fechado",
        feriados: "Feriados: 8h às 16h"
    },
    
    // ===== REDES SOCIAIS =====
    redesSociais: {
        facebook: "https://facebook.com/amigofiel",
        instagram: "https://instagram.com/amigofiel",
        youtube: "https://youtube.com/amigofiel",
        whatsapp: "https://wa.me/5511999999999"
    },
    
    // ===== SERVIÇOS OFERECIDOS =====
    servicos: [
        {
            nome: "Banho & Tosa",
            descricao: "Banho relaxante com produtos premium e tosa profissional para deixar seu pet ainda mais charmoso!",
            icone: "fa-shower",
            corPrimaria: "pink",
            corSecundaria: "purple",
            preco: "A partir de R$ 45,00"
        },
        {
            nome: "Veterinário",
            descricao: "Consultas veterinárias, vacinas e exames com profissionais especializados e equipamentos modernos.",
            icone: "fa-stethoscope",
            corPrimaria: "blue",
            corSecundaria: "cyan",
            preco: "Consulta a partir de R$ 80,00"
        },
        {
            nome: "Hotelaria",
            descricao: "Hospedagem segura e confortável para seu pet quando você precisar viajar. Muito carinho e atenção!",
            icone: "fa-home",
            corPrimaria: "green",
            corSecundaria: "emerald",
            preco: "A partir de R$ 60,00/dia"
        }
    ],
    
    // ===== DIFERENCIAIS =====
    diferenciais: [
        {
            titulo: "Amor e Dedicação",
            descricao: "Tratamos cada pet como se fosse nosso próprio. Amor e carinho em cada detalhe!",
            icone: "fa-heart",
            cor: "pink"
        },
        {
            titulo: "Profissionalismo",
            descricao: "Equipe qualificada e equipamentos de última geração para o melhor atendimento.",
            icone: "fa-certificate",
            cor: "blue"
        },
        {
            titulo: "Flexibilidade",
            descricao: "Horários flexíveis e agendamento online para sua comodidade.",
            icone: "fa-clock",
            cor: "green"
        }
    ],
    
    // ===== DEPOIMENTOS =====
    depoimentos: [
        {
            texto: "O Amigo Fiel transformou a vida do meu cachorro! Eles são incríveis e realmente amam o que fazem.",
            autor: "Maria Silva",
            pet: "Thor",
            avaliacao: 5
        },
        {
            texto: "Melhor pet shop da região! Profissionais competentes e muito carinhosos com os pets.",
            autor: "João Santos",
            pet: "Luna",
            avaliacao: 5
        },
        {
            texto: "Sempre que preciso viajar, deixo meu gato aqui. Fico tranquila sabendo que ele está bem cuidado.",
            autor: "Ana Costa",
            pet: "Mia",
            avaliacao: 5
        }
    ],
    
    // ===== ESTATÍSTICAS =====
    estatisticas: [
        {
            numero: "500+",
            descricao: "Pets Felizes"
        },
        {
            numero: "5+",
            descricao: "Anos de Experiência"
        },
        {
            numero: "24/7",
            descricao: "Suporte"
        }
    ],
    
    // ===== MENSAGENS WHATSAPP =====
    mensagensWhatsApp: {
        agendamento: "Olá! Gostaria de agendar um horário para meu pet!",
        banhoTosa: "Olá! Quero agendar um banho e tosa para meu pet!",
        veterinario: "Olá! Preciso de uma consulta veterinária para meu pet!",
        hotelaria: "Olá! Quero reservar hospedagem para meu pet!",
        duvidas: "Olá! Gostaria de tirar algumas dúvidas sobre os serviços!",
        orcamento: "Olá! Gostaria de um orçamento para os serviços!",
        emergencia: "Olá! Preciso de atendimento de emergência para meu pet!"
    },
    
    // ===== CORES DO TEMA =====
    cores: {
        primaria: {
            inicio: "pink",
            fim: "purple"
        },
        secundaria: {
            inicio: "blue",
            fim: "cyan"
        },
        accent: {
            inicio: "green",
            fim: "emerald"
        },
        hero: {
            cor1: "#ff6b6b",
            cor2: "#4ecdc4",
            cor3: "#45b7d1"
        }
    },
    
    // ===== CONFIGURAÇÕES TÉCNICAS =====
    configuracao: {
        animacoes: true,
        contadoresAnimados: true,
        scrollSuave: true,
        menuMobile: true,
        formularioContato: true,
        botaoWhatsAppFlutuante: true,
        botaoVoltarTopo: true,
        lazyLoading: true,
        acessibilidade: true
    }
};

// ===== FUNÇÕES DE CONFIGURAÇÃO =====

// Função para obter configuração
function getConfig() {
    return PETSHOP_CONFIG;
}

// Função para obter mensagem WhatsApp personalizada
function getMensagemWhatsApp(tipo) {
    return PETSHOP_CONFIG.mensagensWhatsApp[tipo] || PETSHOP_CONFIG.mensagensWhatsApp.duvidas;
}

// Função para gerar link WhatsApp
function gerarLinkWhatsApp(tipo, mensagemPersonalizada = null) {
    const mensagem = mensagemPersonalizada || getMensagemWhatsApp(tipo);
    const telefone = PETSHOP_CONFIG.telefone;
    const mensagemCodificada = encodeURIComponent(mensagem);
    return `https://wa.me/${telefone}?text=${mensagemCodificada}`;
}

// Função para obter cores do tema
function getCoresTema() {
    return PETSHOP_CONFIG.cores;
}

// Função para obter serviços
function getServicos() {
    return PETSHOP_CONFIG.servicos;
}

// Função para obter diferenciais
function getDiferenciais() {
    return PETSHOP_CONFIG.diferenciais;
}

// Função para obter depoimentos
function getDepoimentos() {
    return PETSHOP_CONFIG.depoimentos;
}

// Função para obter estatísticas
function getEstatisticas() {
    return PETSHOP_CONFIG.estatisticas;
}

// Função para verificar se funcionalidade está ativa
function isFuncionalidadeAtiva(funcionalidade) {
    return PETSHOP_CONFIG.configuracao[funcionalidade] || false;
}

// ===== EXPORTAÇÃO PARA USO GLOBAL =====
if (typeof module !== 'undefined' && module.exports) {
    // Node.js
    module.exports = {
        PETSHOP_CONFIG,
        getConfig,
        getMensagemWhatsApp,
        gerarLinkWhatsApp,
        getCoresTema,
        getServicos,
        getDiferenciais,
        getDepoimentos,
        getEstatisticas,
        isFuncionalidadeAtiva
    };
} else {
    // Browser
    window.PETSHOP_CONFIG = PETSHOP_CONFIG;
    window.getConfig = getConfig;
    window.getMensagemWhatsApp = getMensagemWhatsApp;
    window.gerarLinkWhatsApp = gerarLinkWhatsApp;
    window.getCoresTema = getCoresTema;
    window.getServicos = getServicos;
    window.getDiferenciais = getDiferenciais;
    window.getDepoimentos = getDepoimentos;
    window.getEstatisticas = getEstatisticas;
    window.isFuncionalidadeAtiva = isFuncionalidadeAtiva;
}

console.log('⚙️ Configuração do PetShop carregada com sucesso!');
console.log('🐕 PetShop:', PETSHOP_CONFIG.nome);
console.log('📱 WhatsApp:', PETSHOP_CONFIG.telefoneFormatado);
