# venoyScripts

**30 scripts para WordPress e HTML** · JavaScript puro · Exemplos em português

Quer alternar o título da aba, revezar dois banners ou mostrar quanto falta para o frete grátis? Cada efeito tem seu próprio arquivo. Escolha só os que vai usar.

[**Testar os 30 scripts ↗**](https://paulovenoy.github.io/venoyScripts/) · [Baixar coleção](https://github.com/paulovenoy/venoyScripts/archive/refs/heads/main.zip) · [WordPress](#wordpress) · [Catálogo](#catálogo)

[![Galeria com exemplo do título animado e botão de copiar](galeria.png)](https://paulovenoy.github.io/venoyScripts/)

## Galeria

[Abra a galeria online](https://paulovenoy.github.io/venoyScripts/) ou extraia o ZIP e abra [index.html](index.html) no navegador. A galeria funciona localmente. Pesquise pelo efeito, teste na prévia e clique em **Copiar código**. Cole o trecho antes de `</body>` no seu HTML, no ponto onde o componente vai aparecer. Edite os textos, valores e destinos do exemplo.

## Título animado

Se preferir manter o JavaScript em arquivo, copie [titulo.js](scripts/titulo.js) para a pasta `scripts` do seu site e inclua a linha abaixo.

```html
<script src="scripts/titulo.js" defer></script>
```

O título alterna a cada 2,2 segundos e volta ao original após duas rodadas. Troque as frases em `frames`. A animação respeita a preferência por movimento reduzido. Use apenas um dos efeitos de título por página.

## WordPress

1. Instale o ZIP como plugin em uma instalação de teste e ative **venoyScripts**. O plugin só carrega os arquivos solicitados.
2. Para o título animado, insira `[venoy script="titulo"]` em um bloco **Shortcode**. Confira a página publicada no navegador.
3. Para efeitos com marcação, copie o trecho HTML do exemplo da galeria até antes de `<script>` para um bloco **HTML personalizado**. Acrescente um bloco **Shortcode** com o identificador correspondente na mesma página.

Por exemplo, use este HTML com `[venoy script="cupom"]`.

```html
<div data-v-cupom><code>VENOY10</code> <button type="button">Copiar</button> <output></output></div>
```

O [plugin](venoy-scripts.php) usa [wp_enqueue_script](https://developer.wordpress.org/reference/functions/wp_enqueue_script/) no rodapé. O tema precisa chamar `wp_footer()`. Se já usa o shortcode, dispense a cópia do JavaScript inline.

## Catálogo

### Página

| Efeito | ID do shortcode | Precisa de HTML |
| :--- | :--- | :--- |
| [Título animado da aba](scripts/titulo.js) | `titulo` | Não |
| [Recado ao sair da aba](scripts/volte.js) | `volte` | Não |
| [Barra de leitura](scripts/progresso.js) | `progresso` | Não |
| [Voltar ao topo](scripts/topo.js) | `topo` | Não |
| [Ano no rodapé](scripts/ano.js) | `ano` | Sim |
| [Aviso de conexão perdida](scripts/rede.js) | `rede` | Não |

### Conteúdo

| Efeito | ID do shortcode | Precisa de HTML |
| :--- | :--- | :--- |
| [Tempo de leitura](scripts/leitura.js) | `leitura` | Sim |
| [Sumário automático](scripts/sumario.js) | `sumario` | Sim |
| [Uma pergunta por vez](scripts/faq.js) | `faq` | Sim |
| [Leia mais](scripts/expandir.js) | `expandir` | Sim |
| [Filtro sem acentos](scripts/busca.js) | `busca` | Sim |
| [Ajuste do tamanho da letra](scripts/fonte.js) | `fonte` | Sim |

### Formulários

| Efeito | ID do shortcode | Precisa de HTML |
| :--- | :--- | :--- |
| [Mostrar senha](scripts/senha.js) | `senha` | Sim |
| [Caracteres restantes](scripts/limite.js) | `limite` | Sim |
| [Máscara de CEP](scripts/cep.js) | `cep` | Sim |
| [Telefone com DDD](scripts/telefone.js) | `telefone` | Sim |
| [Prévia de imagem local](scripts/arquivo.js) | `arquivo` | Sim |
| [Campo de texto expansível](scripts/altura.js) | `altura` | Sim |

### Loja

| Efeito | ID do shortcode | Precisa de HTML |
| :--- | :--- | :--- |
| [Copiar cupom](scripts/cupom.js) | `cupom` | Sim |
| [Quanto falta para frete grátis](scripts/frete.js) | `frete` | Sim |
| [Quantidade e subtotal](scripts/quantidade.js) | `quantidade` | Sim |
| [Contagem até o fim da oferta](scripts/prazo.js) | `prazo` | Sim |
| [Percentual de desconto](scripts/desconto.js) | `desconto` | Sim |
| [Rodízio de banners](scripts/rodizio.js) | `rodizio` | Sim |

### Interação

| Efeito | ID do shortcode | Precisa de HTML |
| :--- | :--- | :--- |
| [Tema claro e escuro](scripts/tema.js) | `tema` | Sim |
| [Texto digitado](scripts/digitar.js) | `digitar` | Sim |
| [Janela de detalhes](scripts/dialogo.js) | `dialogo` | Sim |
| [Hora de Brasília](scripts/relogio.js) | `relogio` | Sim |
| [Compartilhar página](scripts/compartilhar.js) | `compartilhar` | Sim |
| [Dispensar aviso por sessão](scripts/aviso.js) | `aviso` | Sim |

## Antes de publicar

- Os exemplos de loja fazem cálculos visuais com dados de exemplo. Integre preço, cupom e frete ao seu checkout antes de usá-los em vendas.
- As máscaras ajudam na digitação. Valide os dados também no servidor.
- Teste o compartilhamento e a área de transferência em HTTPS. A prévia isolada pode limitar permissões e armazenamento.
- Para o rodízio, substitua os dois links por seus banners e ajuste o intervalo de 6 segundos. O visitante pode pausar a troca.

[Paulo Venoy](https://github.com/paulovenoy) · Venoy Studio
