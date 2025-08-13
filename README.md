# 🐕 PetShop Amigo Fiel - Página Institucional

Uma página institucional moderna, elegante e responsiva para pet shops, desenvolvida com HTML, Tailwind CSS e JavaScript puro.

## ✨ Características

- **Design Moderno**: Interface elegante com gradientes coloridos e animações suaves
- **Totalmente Responsiva**: Funciona perfeitamente em todos os dispositivos
- **Navegação Fluida**: Scroll suave entre seções e menu mobile otimizado
- **Call-to-Actions**: Botões estratégicos que direcionam para WhatsApp
- **Formulário de Contato**: Com validação e integração com WhatsApp
- **Animações**: Elementos animados no scroll para melhor experiência
- **Performance Otimizada**: Código limpo e eficiente

## 🚀 Como Usar

### 1. Abrir a Página
```bash
# Abra o arquivo index.html em qualquer navegador moderno
# Ou use um servidor local:
python -m http.server 8000
# Depois acesse: http://localhost:8000
```

### 2. Personalizar Informações
Edite o arquivo `index.html` para personalizar:

- **Nome do PetShop**: Altere "Amigo Fiel" para o nome do seu estabelecimento
- **Telefone**: Substitua "5511999999999" pelo seu número do WhatsApp
- **Endereço**: Atualize com o endereço real do seu pet shop
- **Horários**: Modifique os horários de funcionamento
- **Serviços**: Personalize os serviços oferecidos

### 3. Personalizar Cores
As cores principais estão definidas nas classes Tailwind CSS:

- **Rosa/Roxo**: `from-pink-400 to-purple-500` (cores principais)
- **Azul**: `from-blue-400 to-cyan-500` (secundárias)
- **Verde**: `from-green-400 to-emerald-500` (accent)

## 🎨 Estrutura da Página

### Seções Principais

1. **Header/Navegação**
   - Logo com nome do pet shop
   - Menu de navegação responsivo
   - Botão WhatsApp flutuante

2. **Hero Section**
   - Headline impactante e bem-humorada
   - Botões de call-to-action
   - Estatísticas do pet shop

3. **Serviços**
   - Banho & Tosa
   - Veterinário
   - Hotelaria
   - Cada serviço com botão WhatsApp personalizado

4. **Sobre**
   - Diferenciais do pet shop
   - Depoimento de cliente
   - Botão de contato

5. **Contato**
   - Informações de contato
   - Formulário com validação
   - Integração automática com WhatsApp

6. **Footer**
   - Links rápidos
   - Redes sociais
   - Informações de contato

## 📱 Funcionalidades JavaScript

### Menu Mobile
- Toggle automático do menu
- Fechamento ao clicar em links
- Ícone que alterna entre hambúrguer e X

### Navegação Suave
- Scroll suave entre seções
- Header que se esconde/mostra no scroll
- Botão "voltar ao topo" flutuante

### Formulário de Contato
- Validação em tempo real
- Notificações de sucesso/erro
- Redirecionamento automático para WhatsApp

### Animações
- Elementos que aparecem no scroll
- Contadores animados
- Efeitos de hover e transições

## 🔧 Personalização Avançada

### Alterar Número do WhatsApp
```javascript
// No arquivo script.js, altere todas as ocorrências de:
'5511999999999'
// Para o seu número (formato: código do país + DDD + número)
```

### Modificar Cores
```css
/* No arquivo index.html, dentro da tag <style>, altere: */
.hero-gradient {
    background: linear-gradient(135deg, #SUA_COR1 0%, #SUA_COR2 50%, #SUA_COR3 100%);
}
```

### Adicionar Novos Serviços
```html
<!-- Copie e cole este bloco na seção de serviços: -->
<div class="bg-gradient-to-br from-[SUA_COR1]-50 to-[SUA_COR2]-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-[SUA_COR1]-100">
    <div class="w-16 h-16 bg-gradient-to-r from-[SUA_COR1]-400 to-[SUA_COR2]-500 rounded-full flex items-center justify-center mb-6 mx-auto">
        <i class="fas fa-[ICONE] text-white text-2xl"></i>
    </div>
    <h3 class="text-2xl font-bold text-gray-800 mb-4 text-center">Nome do Serviço</h3>
    <p class="text-gray-600 text-center mb-6">Descrição do serviço...</p>
    <div class="text-center">
        <a href="https://wa.me/SEU_NUMERO?text=Olá! Quero agendar [SERVIÇO] para meu pet!" 
           target="_blank"
           class="bg-gradient-to-r from-[SUA_COR1]-500 to-[SUA_COR2]-600 text-white px-6 py-3 rounded-full font-semibold hover:from-[SUA_COR1]-600 hover:to-[SUA_COR2]-700 transition-all duration-300 inline-flex items-center space-x-2">
            <i class="fab fa-whatsapp"></i>
            <span>Agendar</span>
        </a>
    </div>
</div>
```

## 📱 Responsividade

A página é totalmente responsiva e se adapta a:

- **Desktop**: Layout completo com todas as funcionalidades
- **Tablet**: Layout adaptado com menu mobile
- **Mobile**: Design otimizado para telas pequenas
- **Todos os navegadores**: Chrome, Firefox, Safari, Edge

## 🚀 Deploy

### Hospedagem Estática
- **Netlify**: Arraste a pasta do projeto para o Netlify
- **Vercel**: Conecte seu repositório Git
- **GitHub Pages**: Ative nas configurações do repositório
- **Qualquer servidor web**: Faça upload dos arquivos

### Configuração de Domínio
Após o deploy, configure seu domínio personalizado nas configurações da plataforma de hospedagem.

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **Tailwind CSS**: Framework CSS utilitário para design responsivo
- **JavaScript ES6+**: Funcionalidades interativas e animações
- **Font Awesome**: Ícones vetoriais
- **Google Fonts**: Tipografia personalizada

## 📞 Suporte

Para dúvidas ou personalizações específicas:

1. **Verifique o código**: Todos os comentários estão em português
2. **Teste as funcionalidades**: Abra o console do navegador para ver logs
3. **Personalize gradualmente**: Faça uma mudança por vez para facilitar debugging

## 📄 Licença

Este projeto é de uso livre para pet shops e estabelecimentos veterinários. Sinta-se à vontade para personalizar e usar comercialmente.

---

**Desenvolvido com ❤️ para pets e seus tutores! 🐾**
