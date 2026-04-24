<p align="center">
  <img src="./public/favicon.png" alt="The simpsons logo" width="48px" height="48px">
  <br>  
  The Simpsons Wiki
  <br>
  <a href="https://www.linkedin.com/in/paulopbi/" target="_blank">Linkedin</a> • 
  <a href="https://github.com/paulopbi/" target="_blank">Github</a> •  
  <a href="https://github.com/paulopbi/the-simpsons-wiki" target="_blank">Repository</a> •  
  <a href="https://the-simpsons-wiki.vercel.app/" target="_blank">Demo</a>
</p>

<br/>

_The Simpsons Wiki_ é uma aplicação que permite aos usuários explorar e pesquisar personagens da famosa série de TV _"Os Simpsons"_, a aplicação conta com uma lista extensa de personagens, podendo filtrar por nome e obter mais informações como _ocupação_, _nome completo_ e _frase icônica_.

Todos os dados dos personagens são obtidos da API Pública [The Simpsons API](https://thesimpsonsapi.com/).

## Demonstração

<div align="center">
  <img src="./public/demo.png" alt="Demonstração"  />
</div>

<br/>

> Imagem de demonstração

## Funcionalidades

- **Listagem de personagens**: Exibe uma lista de personagens com suas respectivas imagens e informações.
- **Busca de personagens**: Permite buscar personagens por nome.
- **Filtragem em tempo real**: Filtra os personagens em tempo real conforme o usuário digita no campo de busca.
- **Paginação**: Exibe os personagens em páginas, facilitando a navegação.
- **Responsividade**: O projeto é responsivo e pode ser acessado em diferentes dispositivos.
- **Atributo Title**: Adiciona um atributo title aos botões e alguns conteúdos do card para melhorar a acessibilidade e leitura caso o texto seja grande demais.
- **Feedback Visual**: Fornece feedback visual ao usuário sobre o estado da aplicação, como carregamento e erros.
- **Botão de reset**: LRetorna à primeira página.
- **Botão de limpar**: Limpa o campo de busca.
- **Controle de interação**: Os botões de interação são desativados quando o usuário não puder realizar uma ação (como carregar mais personagens, limpar o campo de busca, etc).
- **Custom Hooks**: Hook `useFetch` para gerenciar as requisições à API. 
  - **Generics**: Hook que pode ser reutilizado para qualquer tipo de requisição à API com auxilio do Generics `<T>`. 
  - **Error Handler**: Tratamento de erros com try catch, para que a aplicação não quebre em caso de falha na requisição à API.
  - **Loading State**: Estado de carregamento para que a aplicação não quebre em caso de falha na requisição à API.

## Tecnologias

- **React**: Biblioteca de interface de usuário.
- **TypeScript**: Superset de JavaScript permitindo adicionar tipagem estática.
- **Tailwindcss**: Framework CSS.
- **Shadcn UI**: Biblioteca de componentes.
- **Biome**: Ferramenta de formatação e linting.
- **Bun**: Gerenciador de pacotes.

## Licença

Este projeto é de código aberto e está disponível sob a licença [MIT](./LICENSE).
