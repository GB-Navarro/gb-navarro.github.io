# Proposta de TCC

## Título

**Descritores de Homologia Persistente como Representação de Estado em Aprendizado por Reforço: Robustez a Ruído em Sistemas Dinâmicos Caóticos**

---

## Descrição da Proposta

Este trabalho investiga o uso de **descritores derivados de homologia persistente** como componente da representação de estado em agentes de **aprendizado por reforço (RL)**. A hipótese central é que a estrutura topológica de uma janela temporal recente da trajetória contém informação complementar à observação instantânea, tornando o agente mais robusto a ruído observacional.

A proposta parte da limitação conhecida de representações pontuais de estado: em sistemas dinâmicos caóticos, uma única observação $x_t$ pode ser insuficiente para caracterizar o regime atual do sistema. Em vez de simplesmente ampliar o contexto com uma janela bruta de observações, este trabalho propõe extrair dessa janela um **descritor estrutural** — a *persistence image* — capaz de resumir propriedades topológicas da trajetória recente de forma estável e compacta.

A representação de estado investigada é da forma:

$$s_t = \left[x_t,\; \text{PI}(x_{t-w:t})\right]$$

onde $x_t = (q_t,\, \dot{q}_t)$ é a observação instantânea do sistema, $x_{t-w:t}$ é a janela de observações recentes entre os instantes $t - w$ e $t$, e $\text{PI}(\cdot)$ é um mapeamento que extrai, dessa janela, uma *persistence image* — vetor de dimensão fixa derivado da homologia persistente da nuvem de pontos induzida pela trajetória recente.

O trabalho é delimitado a um **pipeline topológico fixo e justificado**, a um **único ambiente de controle com dinâmica caótica** (oscilador de Duffing forçado), e a um **algoritmo de RL consolidado** (Soft Actor-Critic), de modo a permitir controle experimental rigoroso dentro do escopo de um TCC.

---

## Definições

**Aprendizado por reforço (RL):**
Paradigma de aprendizado de máquina no qual um agente interage com um ambiente ao longo do tempo, observa estados, escolhe ações e recebe recompensas escalares. O objetivo do agente é aprender uma política de decisão que maximize o retorno acumulado esperado.

**Estado:**
Representação da informação disponível ao agente em um dado instante, usada como base para a escolha de ações. Neste trabalho, o interesse está em representações que incorporam não apenas a observação instantânea, mas também informação estrutural sobre a dinâmica recente do sistema.

**Trajetória:**
Sequência temporal de observações geradas pela evolução do sistema dinâmico. Em sistemas caóticos, a trajetória recente pode conter informações sobre o regime atual que não são visíveis em uma única observação pontual.

**Janela temporal:**
Subconjunto consecutivo da trajetória contendo as $w$ observações mais recentes do sistema. Neste trabalho, a janela é a base para extração dos descritores topológicos.

**Topological Data Analysis (TDA):**
Conjunto de métodos que extrai informações estruturais e multiescala de dados com base em conceitos da topologia algébrica. Neste trabalho, a TDA é utilizada para construir representações mais informativas da dinâmica recente do sistema.

**Homologia persistente:**
Ferramenta da TDA que identifica e quantifica estruturas topológicas — como componentes conexas e ciclos — que persistem em diferentes escalas dos dados. Produz como saída um *diagrama de persistência*, que registra o surgimento e desaparecimento dessas estruturas ao longo de uma filtração.

**Persistence image:**
Vetorização de um diagrama de persistência obtida por discretização em uma grade $n \times n$ com suavização por kernel gaussiano. Produz um vetor de dimensão fixa $n^2$, diferenciável e teoricamente estável a pequenas perturbações dos dados de entrada.

**Embedding por atraso (Takens):**
Técnica que reconstrói a dinâmica de um sistema a partir de uma única variável observada, construindo vetores da forma $(x_t, x_{t-\tau}, x_{t-2\tau}, \ldots)$ com parâmetros de dimensão $d$ e atraso $\tau$. A janela temporal é mapeada para uma nuvem de pontos em $\mathbb{R}^d$ por esse procedimento.

**Complexo de Vietoris-Rips:**
Construção simplicial que conecta pontos de uma nuvem cuja distância mútua é menor que um limiar $\epsilon$ variável. A variação de $\epsilon$ define a filtração usada no cálculo da homologia persistente.

**Oscilador de Duffing:**
Sistema dinâmico não linear de segunda ordem descrito por $\ddot{q} + \delta\dot{q} + \alpha q + \beta q^3 = \gamma \cos(\omega t)$, cujo comportamento transita entre regimes periódico e caótico conforme os parâmetros. É amplamente utilizado como benchmark em controle não linear.

**Soft Actor-Critic (SAC):**
Algoritmo de RL de política estocástica para espaços de ação contínuos, baseado no princípio de maximização de entropia. Apresenta boa estabilidade de treinamento e desempenho competitivo em tarefas de controle contínuo.

**Robustez a ruído:**
Capacidade do agente de manter desempenho satisfatório quando as observações do ambiente são perturbadas por ruído aditivo. Neste trabalho, é o eixo principal de avaliação comparativa entre representações de estado.

---

## Problema de Pesquisa

> **A incorporação de *persistence images* de janelas temporais à representação de estado produz agentes de RL com maior robustez a ruído observacional do que representações baseadas em observação pontual ou em estatísticas descritivas da mesma janela, no contexto de controle do oscilador de Duffing?**

---

## Hipóteses

**H1 — Robustez a ruído:**
Sob ruído gaussiano aditivo de desvio padrão $\sigma > 0$, o agente com representação topológica (TDA) apresenta menor degradação de retorno acumulado em relação ao seu desempenho sem ruído, comparado aos baselines B1, B2 e B3.

**H2 — Discriminação entre regimes:**
A *persistence image* varia de forma mais discriminativa entre os regimes dinâmicos do Duffing (caótico e periódico) do que as estatísticas descritivas utilizadas no baseline B3 — verificável por análise de separabilidade das representações via t-SNE ou UMAP, antes do treinamento de RL.

**H3 — Ganho topológico além do contexto:**
O ganho de robustez do agente TDA não é explicado apenas pelo aumento da janela de contexto: o baseline B2, que utiliza a mesma janela sem extração topológica, apresentará desempenho inferior ao agente TDA sob ruído.

---

## Objetivo Geral

Investigar, de forma experimental e comparativa, se descritores de homologia persistente extraídos de janelas temporais conferem ao agente de RL maior robustez a ruído observacional do que representações alternativas de estado, no contexto de controle do oscilador de Duffing forçado.

---

## Objetivos Específicos

- Estudar os fundamentos de TDA aplicados a séries temporais, com ênfase em homologia persistente e *persistence images*.
- Implementar o pipeline topológico completo: embedding por atraso → complexo de Vietoris-Rips → homologia persistente → *persistence image*.
- Realizar uma pré-análise exploratória das *persistence images* geradas a partir de trajetórias do Duffing, avaliando sua estabilidade sob ruído e capacidade de discriminação entre regimes antes do treinamento de RL.
- Integrar os descritores topológicos ao estado do agente SAC e treinar os quatro agentes (proposto e três baselines) sob protocolo experimental controlado.
- Comparar o desempenho dos agentes sob diferentes níveis de ruído observacional, com análise estatística baseada em múltiplas seeds.
- Medir e reportar o custo computacional por passo de tempo de cada representação, discutindo o trade-off entre informatividade e viabilidade prática.

---

## Tarefa de RL e Ambiente

### Ambiente: Oscilador de Duffing Forçado

O ambiente de controle é o oscilador de Duffing forçado, descrito por:

$$\ddot{q} + \delta\dot{q} + \alpha q + \beta q^3 = \gamma \cos(\omega t)$$

O ambiente será implementado em Python com integração numérica por Runge-Kutta (RK4) e interface compatível com Gymnasium.

| Elemento | Definição |
|---|---|
| **Observação** | $x_t = (q_t,\, \dot{q}_t)$, possivelmente corrompida por ruído gaussiano $\mathcal{N}(0, \sigma^2)$ |
| **Ação** | Força de controle $u_t \in \mathbb{R}$, aplicada aditivamente ao sistema |
| **Recompensa** | $r_t = -\lVert x_t - x^*\rVert^2 - \lambda u_t^2$, penalizando desvio do estado alvo e custo de controle |
| **Episódio** | $T$ passos de tempo com reinicialização aleatória do estado inicial |

A escolha do Duffing é motivada por: (1) dinâmica caótica com transições ricas entre regimes; (2) ser um benchmark estabelecido em controle não linear; (3) ter tarefa de controle com recompensa bem definida, facilitando comparações.

---

## Pipeline Topológico

A partir da janela temporal $x_{t-w:t}$, a *persistence image* é construída em quatro etapas:

**Etapa 1 — Embedding por atraso (Takens):**
A janela $x_{t-w:t}$ é mapeada para uma nuvem de pontos em $\mathbb{R}^d$ via embedding por atraso com parâmetros $(d, \tau)$ selecionados por critério de informação mútua sobre trajetórias sem ruído.

**Etapa 2 — Complexo de Vietoris-Rips:**
Construído sobre a nuvem de pontos com filtração por distância euclidiana, para valores crescentes do limiar $\epsilon$.

**Etapa 3 — Homologia persistente:**
Extração dos diagramas de persistência em dimensões $H_0$ (componentes conexas) e $H_1$ (ciclos de dimensão 1).

**Etapa 4 — Persistence image:**
Vetorização do diagrama de persistência em uma grade $n \times n$ com kernel gaussiano, produzindo um vetor de dimensão fixa $n^2$ concatenado ao estado do agente.

A escolha de *persistence images* em detrimento de *persistence landscapes* ou *silhouettes* é justificada por sua estabilidade teórica provada, diferenciabilidade e facilidade de integração com redes neurais.

---

## Representação de Estado e Baselines

Quatro agentes serão treinados com o mesmo algoritmo (SAC), variando apenas a representação de estado:

| Agente | Representação | Motivação do baseline |
|---|---|---|
| **B1 — Pontual** | $s_t = x_t$ | Referência mínima; observação instantânea sem contexto |
| **B2 — Janela bruta** | $s_t = [x_t,\, x_{t-w:t}]$ | Isola o efeito do contexto temporal, sem extração estrutural |
| **B3 — Janela + estatísticas** | $s_t = [x_t,\, \mu,\, \sigma^2,\, \hat{\rho}]$ da janela | Isola o efeito da topologia frente a estatísticas descritivas simples |
| **Proposto — TDA** | $s_t = [x_t,\, \text{PI}(x_{t-w:t})]$ | Representação topológica via *persistence image* |

Os baselines B2 e B3 são essenciais: sem B2, qualquer ganho do agente TDA pode ser atribuído simplesmente ao aumento de contexto; sem B3, o ganho pode ser explicado por estatísticas elementares da janela. Somente a comparação conjunta permite isolar a contribuição específica da topologia.

---

## Metodologia

### Etapa 1 — Pré-análise da Representação Topológica

Antes do treinamento de qualquer agente, será realizada uma análise exploratória das *persistence images* geradas a partir de trajetórias do Duffing. Os objetivos desta etapa são:

- Verificar se as imagens são estáveis sob pequenas perturbações de ruído.
- Verificar se discriminam entre os regimes caótico e periódico do sistema.
- Selecionar os hiperparâmetros do pipeline: tamanho de janela $w$, parâmetros de embedding $(d, \tau)$ e resolução da grade $n \times n$.
- Avaliar a separabilidade das representações via t-SNE/UMAP.

Esta etapa reduz o risco experimental de investir o TCC inteiro em uma representação que não carrega informação útil para o agente.

### Etapa 2 — Treinamento dos Agentes

- **Algoritmo:** SAC via Stable-Baselines3.
- **Protocolo de ruído:** os agentes são treinados **sem ruído** e avaliados com níveis crescentes $\sigma \in \{0,\; 0{,}01,\; 0{,}05,\; 0{,}10,\; 0{,}20\}$, separando treinamento de avaliação para medir robustez genuína.
- **Repetições:** 5 seeds por configuração para análise estatística com intervalo de confiança.
- **Métrica principal:** retorno acumulado médio por episódio em função de $\sigma$.

### Etapa 3 — Análise de Custo Computacional

Será medido e reportado o tempo médio de cálculo da representação por passo de tempo para cada agente, discutindo o trade-off entre qualidade informacional da representação e custo de uso em tempo real.

---

## Avaliação

As comparações entre os modelos considerarão:

- **Retorno acumulado médio** em função do nível de ruído $\sigma$.
- **Taxa de degradação de desempenho** com o aumento de $\sigma$, medida como queda percentual em relação ao desempenho a $\sigma = 0$.
- **Estabilidade da política** ao longo dos episódios de avaliação.
- **Custo computacional** por passo de tempo para cada representação.

---

## Escopo e Limitações

Este trabalho **não** aborda:

- Mudanças de regime durante o treinamento (identificado como trabalho futuro relevante).
- Múltiplos sistemas dinâmicos (Lorenz, Rössler, Hénon etc.).
- Representação puramente topológica $s_t = T(x_{t-w:t})$ sem observação instantânea.
- Desenvolvimento ou modificação de algoritmos de RL.

Essas delimitações são deliberadas: ao reduzir o escopo, o trabalho ganha profundidade experimental e produz conclusões mais sólidas e verificáveis.

---

## Resultados Esperados

| Entregável | Descrição |
|---|---|
| Revisão bibliográfica | RL, TDA aplicada a séries temporais e trabalhos existentes em TDA + RL |
| Pré-análise exploratória | Estabilidade e discriminabilidade das *persistence images* no oscilador de Duffing |
| Pipeline reproduzível | Código documentado para extração de descritores topológicos a partir de janelas temporais |
| Experimentos comparativos | Comparação dos quatro agentes sob diferentes níveis de ruído, com intervalos de confiança |
| Análise crítica | Discussão de quando a topologia agrega valor, quando não agrega, e o custo computacional associado |

---

## Comentário Final

A proposta busca responder, de forma objetiva e com comparações rigorosas, se *persistence images* conferem a agentes de RL robustez a ruído superior à obtida por baselines naturais — e a que custo computacional. Ao delimitar o ambiente, o algoritmo, o pipeline topológico e os baselines desde o início, o trabalho está estruturado para produzir conclusões experimentalmente válidas dentro do escopo de um TCC.