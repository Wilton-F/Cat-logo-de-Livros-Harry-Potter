# Catálogo Harry Potter — React

## Descrição
Aplicação frontend desenvolvida em React para listar e exibir detalhes de livros do universo Harry Potter, consumindo dados em tempo real da **PotterAPI**. O projeto tem como objetivo revisar componentes, estado (`useState`), eventos, renderização de listas, renderização condicional, consumo de API REST, organização do projeto, testes, documentação e versionamento com Git/GitHub.

## Funcionalidades
- **Estado inicial:** Exibe o título do catálogo e o botão **Buscar Livros**.
- **Consulta à API:** Ao clicar em **Buscar Livros**, realiza requisição `HTTP GET` à PotterAPI.
- **Listagem de livros:** Exibe somente o título e o ano de publicação de cada livro.
- **Card de detalhes:** Ao selecionar um livro, exibe título, ano de publicação, capa, descrição/sinopse e número de páginas (quando disponível).
- **Fechar detalhes:** Permite fechar o card e retornar à visualização da lista sem refazer a consulta.
- **Feedback de carregamento:** Exibe `"Buscando livros..."` durante a requisição.
- **Tratamento de erros:** Exibe mensagem clara em caso de falha na API com opção de **Tentar novamente**.
- **Interface responsiva:** Layout adaptável para computador e celular.

## Tecnologias utilizadas
- React 18
- Vite
- JavaScript (ES6+)
- CSS3 (Grid, Flexbox e Media Queries)

## API
- **Repositório e documentação:** [PotterAPI](https://github.com/fedeperin/potterapi)
- **Endpoint consumido:** `https://potterapi-fedeperin.vercel.app/pt/books`

## Pré-requisitos
- Node.js (v18+ recomendado; testado na v24.21.0)
- npm (gerenciador de pacotes)

## Como instalar
1. Clone o repositório:
   ```bash
   git clone https://github.com/Wilton-F/Catálogo-de-Livros-Harry-Potter.git
   cd Catálogo-de-Livros-Harry-Potter
   ```
   *(Substitua a URL acima pela URL exata do seu repositório, se necessário.)*

2. Instale as dependências:
   ```bash
   npm install
   ```

## Como executar
Inicie o servidor de desenvolvimento local:
```bash
npm run dev
```
Acesse o endereço exibido no terminal (geralmente `http://localhost:5173`).

Para gerar o build de produção:
```bash
npm run build
```

## Equipe
| Integrante | Matrícula | Papel | Contribuições |
|---|---|---|---|
| Wilton Ferreira | 01904543 | Scrum Master | Organização de tarefas, acompanhamento, PRs e revisão |
| Gilberto José de Oliveira Neto | 01887182 | Desenvolvedor | Estruturação do `App.jsx`, consumo da API e estados |
| Emmanuel Matheus Dias da Silva Freitas | 01893101 | Desenvolvedor | Componentes `BookList`, `BookDetailsCard`, `extractYear` e estilização |
| Guilherme Marques Pereira da Silva | 01893731 | Testador | Plano de testes, execução dos cenários T01–T05 |
| Higor da silva dantas | 01909267 | Testador | Execução dos cenários T06–T10, relato de defeitos |
| Eduardo Lucas Dias da Silva | 01530885 | Documentador | Documentação no `README.md` e relatórios |

## Processo de desenvolvimento com Git
- **Branch principal (`main`):** Versão estável e pronta para entrega.
- **Branches de trabalho:** Funcionalidades, correções e testes desenvolvidos em branches separadas (ex.: `feature-buscar-livros`, `feature-lista-livros`, `feature-card-detalhes`, `fix-ano-lançamento`, `style-responsividade`, `teste-cenarios-t01-t10`).
- **Commits:** Realizados de forma incremental e descritiva.
- **Pull Requests:** Integração das branches à `main` via Pull Request com revisão entre integrantes.

## Testes realizados
| Teste | Cenário | Resultado | Observações |
|---|---|---|---|
| T01 | Abrir a aplicação | Aprovado | Botão "Buscar Livros" exibido corretamente |
| T02 | Clicar em "Buscar Livros" | Aprovado | API consultada e lista renderizada |
| T03 | Verificar item da listagem | Aprovado | Exibe apenas título e ano, sem capa ou sinopse |
| T04 | Selecionar um livro | Aprovado | Card de detalhes exibido ao clicar no item |
| T05 | Verificar detalhes | Aprovado | Exibe título, ano, descrição, capa e páginas |
| T06 | Fechar card | Aprovado | Botão "Fechar detalhes" oculta o card mantendo a lista |
| T07 | Durante a consulta | Aprovado | Mensagem "Buscando livros..." exibida |
| T08 | Simular ou observar falha de API | Aprovado | Mensagem de erro e botão "Tentar novamente" exibidos |
| T09 | Clicar novamente no botão | Aprovado | Nova busca executada sem quebrar a interface |
| T10 | Testar em tela estreita | Aprovado | Layout responsivo em telas menores que 768px |

## Capturas de tela

<img width="675" height="379" alt="image" src="https://github.com/user-attachments/assets/5d4cabd0-d199-4259-8760-92613e49f697" />

<img width="669" height="382" alt="image" src="https://github.com/user-attachments/assets/a8009466-c8d5-46e3-a85f-5896a6ed8206" />

<img width="862" height="432" alt="image" src="https://github.com/user-attachments/assets/b38c6a89-7c60-49ce-a998-7185c5c2e27d" />

<img width="772" height="428" alt="image" src="https://github.com/user-attachments/assets/0a2d20cb-195a-46d1-8f52-a13ae607b8f0" />

<img width="384" height="337" alt="image" src="https://github.com/user-attachments/assets/9ff1aca8-355d-4500-9b1e-d37be78899c2" />
