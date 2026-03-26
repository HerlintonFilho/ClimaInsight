# 🌦️ ClimaInsight

Dashboard climático inteligente desenvolvido com Node.js, que consome dados em tempo real da OpenWeatherMap API e exibe informações de forma visual e interativa.

---

## 🚀 Funcionalidades

* 🔍 Busca de clima por cidade
* 🌡️ Temperatura em tempo real
* 💧 Umidade do ar
* 🌬️ Velocidade do vento
* ☁️ Descrição do clima
* 🎨 Interface moderna com Bootstrap
* 🔐 Requisições via POST (sem expor parâmetros na URL)

---

## 🛠️ Tecnologias utilizadas

* Node.js
* Express
* EJS (Template Engine)
* Axios
* Bootstrap 5
* OpenWeatherMap API

---

## 📂 Estrutura do projeto

```
project/
├── controllers/
│   └── main.js
├── routes/
│   └── routes.js
├── views/
│   ├── index.ejs
│   └── result.ejs
├── index.js
└── package.json
```

---

## ⚙️ Como executar o projeto

### 1. Clone o repositório

```
git clone https://github.com/seu-usuario/climainsight.git
```

### 2. Acesse a pasta

```
cd climainsight
```

### 3. Instale as dependências

```
npm install
```

### 4. Configure sua API Key

No arquivo `controllers/main.js`, adicione sua chave da OpenWeatherMap:

```js
const API_KEY = "API_KEY";
```

---

### 5. Execute o projeto

```
node index.js
```

---

### 6. Acesse no navegador

```
http://localhost:3000
```

---

## 🌐 API utilizada

Este projeto utiliza a API da OpenWeatherMap API para obter dados climáticos em tempo real.

---

## 💡 Possíveis melhorias

* 📊 Adicionar gráficos com histórico de temperatura
* 🌍 Integração com mapas (OpenStreetMap)
* 🔔 Sistema de alertas climáticos
* 💾 Persistência de dados em banco (MongoDB/PostgreSQL)
* 📱 Versão mobile (React Native)

---

## 📸 Preview

> Interface moderna com busca de cidades e exibição detalhada do clima.

---

## 🧠 Aprendizados

* Integração com APIs externas
* Arquitetura MVC no Node.js
* Manipulação de requisições HTTP (GET/POST)
* Renderização dinâmica com EJS
* Construção de interfaces com Bootstrap

---

## 📄 Licença

Este projeto é de uso livre para fins de estudo e portfólio.

---

## 👨‍💻 Autor

Desenvolvido por você 🚀
