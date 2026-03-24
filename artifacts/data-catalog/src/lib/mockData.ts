export interface CatalogEntry {
  id: string;
  tableName: string;
  description: string;
  owner: string;
  tags: string[];
  createdAt: string;
  type: "tabela" | "visao" | "consulta";
  database: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export const MOCK_CATALOG: CatalogEntry[] = [
  {
    id: "1",
    tableName: "tb_pedidos_venda",
    description: "Tabela transacional contendo todos os pedidos de venda de clientes, incluindo itens, totais e status de entrega.",
    owner: "engenharia-de-dados",
    tags: ["vendas", "pedidos", "transacional"],
    createdAt: "15/01/2024",
    type: "tabela",
    database: "prod_dw",
  },
  {
    id: "2",
    tableName: "tb_clientes",
    description: "Tabela mestre de clientes com dados demográficos, informações de contato, segmentação e métricas de valor vitalício.",
    owner: "time-crm",
    tags: ["clientes", "crm", "dados-mestre"],
    createdAt: "20/01/2024",
    type: "tabela",
    database: "prod_dw",
  },
  {
    id: "3",
    tableName: "vw_vendas_por_cliente",
    description: "Visão agregada que une tb_pedidos_venda com tb_clientes para fornecer resumos de receita por segmento de cliente.",
    owner: "analytics",
    tags: ["vendas", "clientes", "join", "agregado"],
    createdAt: "03/02/2024",
    type: "visao",
    database: "prod_dw",
  },
  {
    id: "4",
    tableName: "qry_receita_mensal",
    description: "Detalhamento de receita mensal por categoria de produto e região. Utilizado pelo painel financeiro.",
    owner: "bi-financeiro",
    tags: ["receita", "financeiro", "mensal"],
    createdAt: "14/02/2024",
    type: "consulta",
    database: "prod_dw",
  },
  {
    id: "5",
    tableName: "tb_produtos",
    description: "Catálogo de produtos com SKUs, categorias, faixas de preço e atributos de estoque.",
    owner: "engenharia-de-dados",
    tags: ["produtos", "estoque", "dados-mestre"],
    createdAt: "22/02/2024",
    type: "tabela",
    database: "prod_dw",
  },
  {
    id: "6",
    tableName: "qry_top_clientes_join",
    description: "Consulta que une tb_pedidos_venda e tb_clientes para classificar os 100 principais clientes por valor vitalício nos últimos 12 meses.",
    owner: "analytics",
    tags: ["vendas", "clientes", "join", "ranking"],
    createdAt: "01/03/2024",
    type: "consulta",
    database: "prod_dw",
  },
  {
    id: "7",
    tableName: "tb_campanhas_marketing",
    description: "Todas as definições de campanhas de marketing, canais, orçamentos e públicos-alvo.",
    owner: "ops-marketing",
    tags: ["marketing", "campanhas"],
    createdAt: "10/03/2024",
    type: "tabela",
    database: "marketing_db",
  },
  {
    id: "8",
    tableName: "vw_funil_conversao",
    description: "Visão do funil de marketing desde a aquisição de leads até o fechamento, unindo dados de CRM e vendas.",
    owner: "ops-marketing",
    tags: ["funil", "conversao", "join", "marketing"],
    createdAt: "18/03/2024",
    type: "visao",
    database: "marketing_db",
  },
  {
    id: "9",
    tableName: "tb_chamados_suporte",
    description: "Histórico de chamados de suporte ao cliente com tempos de resolução, categorias e pontuações CSAT.",
    owner: "time-cx",
    tags: ["suporte", "clientes", "csat"],
    createdAt: "02/04/2024",
    type: "tabela",
    database: "cx_db",
  },
  {
    id: "10",
    tableName: "qry_features_churn",
    description: "Conjunto de features para modelo de ML de churn, combinando recência, frequência de compras e sinais de suporte.",
    owner: "ciencia-de-dados",
    tags: ["churn", "ml", "clientes", "join"],
    createdAt: "15/04/2024",
    type: "consulta",
    database: "prod_dw",
  },
  {
    id: "11",
    tableName: "tb_regioes",
    description: "Tabela de domínio para regiões geográficas, países e atribuições de território.",
    owner: "engenharia-de-dados",
    tags: ["geografia", "dominio", "dados-mestre"],
    createdAt: "20/04/2024",
    type: "tabela",
    database: "prod_dw",
  },
  {
    id: "12",
    tableName: "vw_desempenho_produto",
    description: "Visão mensal de desempenho de produtos unindo tb_produtos, tb_pedidos_venda e tb_regioes.",
    owner: "analytics",
    tags: ["produtos", "vendas", "join", "mensal"],
    createdAt: "05/05/2024",
    type: "visao",
    database: "prod_dw",
  },
];

export const INITIAL_CHAT: ChatMessage[] = [
  {
    id: "1",
    role: "user",
    content: "Quais consultas devo usar para cruzar dados de vendas com clientes?",
    timestamp: "10:24",
  },
  {
    id: "2",
    role: "assistant",
    content: `Encontrei **3 consultas** no catálogo que fazem JOIN entre as tabelas \`tb_pedidos_venda\` e \`tb_clientes\`. Veja:

**1. vw_vendas_por_cliente**
> Visão agregada unindo pedidos de venda com clientes para resumos de receita por segmento.
> Dono: analytics · Tags: vendas, clientes, join

**2. qry_top_clientes_join**
> Classifica os 100 melhores clientes por valor vitalício nos últimos 12 meses.
> Dono: analytics · Tags: vendas, clientes, join, ranking

**3. qry_features_churn**
> Conjunto de features combinando recência, frequência e sinais de suporte — inclui join com clientes.
> Dono: ciencia-de-dados · Tags: churn, ml, clientes, join

Quer que eu mostre o SQL de alguma dessas consultas?`,
    timestamp: "10:24",
  },
  {
    id: "3",
    role: "user",
    content: "Mostre todas as tabelas que pertencem ao time de analytics.",
    timestamp: "10:26",
  },
  {
    id: "4",
    role: "assistant",
    content: `O time de **analytics** possui **3 entradas** no catálogo:

| Nome | Tipo | Descrição |
|------|------|-----------|
| vw_vendas_por_cliente | Visão | Resumos de receita por segmento de cliente |
| qry_top_clientes_join | Consulta | Top 100 clientes por valor vitalício |
| vw_desempenho_produto | Visão | Desempenho mensal de produtos por região |

Todas as entradas estão no banco \`prod_dw\`. Você pode ver os detalhes completos na aba Catálogo. Quer que eu busque tabelas relacionadas que o time de analytics costuma usar em joins?`,
    timestamp: "10:26",
  },
  {
    id: "5",
    role: "user",
    content: "Quais tags são mais usadas no catálogo?",
    timestamp: "10:28",
  },
  {
    id: "6",
    role: "assistant",
    content: `Com base no catálogo atual, aqui estão as **tags mais utilizadas**:

| Tag | Ocorrências |
|-----|-------------|
| join | 5 entradas |
| clientes | 5 entradas |
| vendas | 4 entradas |
| dados-mestre | 3 entradas |
| mensal | 2 entradas |
| marketing | 2 entradas |

As tags **join** e **clientes** são as mais frequentes, o que indica que o time frequentemente constrói consultas entre domínios, ligando dados transacionais e de CRM. Quer que eu encontre todas as entradas com uma tag específica?`,
    timestamp: "10:28",
  },
];

export const ALL_TAGS = [
  "vendas", "pedidos", "clientes", "crm", "join", "agregado", "receita",
  "financeiro", "mensal", "produtos", "estoque", "dados-mestre", "ranking",
  "marketing", "campanhas", "funil", "conversao", "suporte", "csat",
  "churn", "ml", "geografia", "dominio", "transacional",
];
