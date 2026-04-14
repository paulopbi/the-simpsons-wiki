<p align="center">
  <img src="https://img.shields.io/badge/React-353869?style=for-the-badge&logo=react&logoColor=white" alt="React Badge" />
  <img src="https://img.shields.io/badge/Tailwind-353869?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwindcss Badge" />
  <img src="https://img.shields.io/badge/TypeScript-353869?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript Badge" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Shadcn_UI-353869?style=for-the-badge&logo=shadcnui&logoColor=white" alt="Shadcn UI Badge" />
  <img src="https://img.shields.io/badge/biome-353869?style=for-the-badge&logo=biome&logoColor=white" alt="biome" />
  <img src="https://img.shields.io/badge/bun-353869?style=for-the-badge&logo=bun&logoColor=white" alt="bun" />
</p>


- [The Simpsons Wiki](#the-simpsons-wiki)
  - [Demonstração](#demonstração)
  - [Funcionalidades](#funcionalidades)
  - [Tecnologias](#tecnologias)
  - [Licença](#licença)
  - [Contato](#contato)

<br/>

## The Simpsons Wiki

_The simpsons wiki_ é uma aplicação que permite aos usuários explorar e pesquisar personagens da famosa série de TV _"Os Simpsons"_ a mesma conta com uma lista extensa de personagens, podendo filtrar por nome.

Todos os dados vem da API Publica [The Simpsons API](https://thesimpsonsapi.com/), você pode conferir a demonstração abaixo.

### Demonstração

<div align="center">
  <img src="./public/demo.png" alt="Demonstração"  />
</div>

> Veja o projeto completo [clicando aqui](https://the-simpsons-wiki.vercel.app/)

### Funcionalidades

- **Listagem de personagens**: Exibe uma lista de personagens com suas respectivas imagens e informações.
- **Busca de personagens**: Permite buscar personagens por nome.
- **Filtragem em tempo real**: Filtra os personagens em tempo real conforme o usuário digita no campo de busca.
- **Paginação**: Exibe os personagens em páginas, facilitando a navegação.
- **Responsividade**: O projeto é responsivo e pode ser acessado em diferentes dispositivos.
- **Atributo Title**: Adiciona um atributo title aos botões e alguns conteúdos do card para melhorar a acessibilidade e leitura caso o texto seja grande demais.
- **Feedback Visual**: Fornece feedback visual ao usuário sobre o estado da aplicação, como carregamento e erros.
- **Botão de reset**: LRetorna à primeira página.
- **Botão de limpar**: Limpa o campo de busca.
- **Custom Hooks**: Hook `useFetch` para gerenciar as requisições à API. 
  - **Generics**: Hook que pode ser reutilizado para qualquer tipo de requisição à API com auxilio do Generics `<T>`. 
  - **Error Handler**: Tratamento de erros com try catch, para que a aplicação não quebre em caso de falha na requisição à API.
  - **Loading State**: Estado de carregamento para que a aplicação não quebre em caso de falha na requisição à API.

### Tecnologias

- **React**: Biblioteca de interface de usuário.
- **TypeScript**: Superset de JavaScript permitindo adicionar tipagem estática.
- **Tailwindcss**: Framework CSS.
- **Shadcn UI**: Biblioteca de componentes.
- **Biome**: Ferramenta de formatação e linting.
- **Bun**: Gerenciador de pacotes.

### Licença

Este projeto é de código aberto e está disponível sob a licença [MIT](./LICENSE).

### Contato

Me siga nas redes sociais:

- [GitHub](https://github.com/paulopbi)
- [LinkedIn](https://www.linkedin.com/in/paulopbi/)
