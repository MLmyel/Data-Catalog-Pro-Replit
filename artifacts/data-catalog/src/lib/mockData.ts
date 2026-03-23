export interface CatalogEntry {
  id: string;
  tableName: string;
  description: string;
  owner: string;
  tags: string[];
  createdAt: string;
  type: "table" | "view" | "query";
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
    tableName: "tb_sales_orders",
    description: "Transactional table containing all customer sales orders including line items, totals, and fulfillment status.",
    owner: "data-engineering",
    tags: ["sales", "orders", "transactional"],
    createdAt: "2024-01-15",
    type: "table",
    database: "prod_dwh",
  },
  {
    id: "2",
    tableName: "tb_customers",
    description: "Master customer table with demographics, contact info, segmentation, and lifetime value metrics.",
    owner: "crm-team",
    tags: ["customers", "crm", "master-data"],
    createdAt: "2024-01-20",
    type: "table",
    database: "prod_dwh",
  },
  {
    id: "3",
    tableName: "vw_sales_by_customer",
    description: "Aggregated view joining tb_sales_orders with tb_customers to provide revenue summaries per customer segment.",
    owner: "analytics",
    tags: ["sales", "customers", "join", "aggregated"],
    createdAt: "2024-02-03",
    type: "view",
    database: "prod_dwh",
  },
  {
    id: "4",
    tableName: "qry_monthly_revenue",
    description: "Monthly revenue breakdown by product category and region. Used by the finance dashboard.",
    owner: "finance-bi",
    tags: ["revenue", "finance", "monthly"],
    createdAt: "2024-02-14",
    type: "query",
    database: "prod_dwh",
  },
  {
    id: "5",
    tableName: "tb_products",
    description: "Product catalog with SKUs, categories, pricing tiers, and inventory attributes.",
    owner: "data-engineering",
    tags: ["products", "inventory", "master-data"],
    createdAt: "2024-02-22",
    type: "table",
    database: "prod_dwh",
  },
  {
    id: "6",
    tableName: "qry_top_customers_join",
    description: "Query joining tb_sales_orders and tb_customers to rank top 100 customers by LTV in the last 12 months.",
    owner: "analytics",
    tags: ["sales", "customers", "join", "ranking"],
    createdAt: "2024-03-01",
    type: "query",
    database: "prod_dwh",
  },
  {
    id: "7",
    tableName: "tb_marketing_campaigns",
    description: "All marketing campaign definitions, channels, budgets, and target audiences.",
    owner: "marketing-ops",
    tags: ["marketing", "campaigns"],
    createdAt: "2024-03-10",
    type: "table",
    database: "marketing_db",
  },
  {
    id: "8",
    tableName: "vw_funnel_conversion",
    description: "Marketing funnel view from lead acquisition through to closed deal, joining CRM and sales data.",
    owner: "marketing-ops",
    tags: ["funnel", "conversion", "join", "marketing"],
    createdAt: "2024-03-18",
    type: "view",
    database: "marketing_db",
  },
  {
    id: "9",
    tableName: "tb_support_tickets",
    description: "Customer support ticket history with resolution times, categories, and CSAT scores.",
    owner: "cx-team",
    tags: ["support", "customers", "csat"],
    createdAt: "2024-04-02",
    type: "table",
    database: "cx_db",
  },
  {
    id: "10",
    tableName: "qry_churn_prediction_features",
    description: "Feature set query for ML churn model, combining purchase recency, frequency, and support signals.",
    owner: "data-science",
    tags: ["churn", "ml", "customers", "join"],
    createdAt: "2024-04-15",
    type: "query",
    database: "prod_dwh",
  },
  {
    id: "11",
    tableName: "tb_regions",
    description: "Lookup table for geographic regions, countries, and territory assignments.",
    owner: "data-engineering",
    tags: ["geography", "lookup", "master-data"],
    createdAt: "2024-04-20",
    type: "table",
    database: "prod_dwh",
  },
  {
    id: "12",
    tableName: "vw_product_performance",
    description: "Monthly product performance view joining tb_products, tb_sales_orders, and tb_regions.",
    owner: "analytics",
    tags: ["products", "sales", "join", "monthly"],
    createdAt: "2024-05-05",
    type: "view",
    database: "prod_dwh",
  },
];

export const INITIAL_CHAT: ChatMessage[] = [
  {
    id: "1",
    role: "user",
    content: "Which queries should I use to join sales data with customers?",
    timestamp: "10:24 AM",
  },
  {
    id: "2",
    role: "assistant",
    content: `I found **3 queries** in the catalog that JOIN the \`tb_sales\` and \`tb_customers\` tables. Here they are:

**1. vw_sales_by_customer**
> Aggregated view joining sales orders with customers to provide revenue summaries per customer segment.
> Owner: analytics · Tags: sales, customers, join

**2. qry_top_customers_join**
> Ranks top 100 customers by LTV in the last 12 months using a join between tb_sales_orders and tb_customers.
> Owner: analytics · Tags: sales, customers, join, ranking

**3. qry_churn_prediction_features**
> Feature set combining purchase recency, frequency, and support signals — includes a customer join.
> Owner: data-science · Tags: churn, ml, customers, join

Would you like me to show you the SQL for any of these?`,
    timestamp: "10:24 AM",
  },
  {
    id: "3",
    role: "user",
    content: "Show me all tables owned by the analytics team.",
    timestamp: "10:26 AM",
  },
  {
    id: "4",
    role: "assistant",
    content: `The **analytics** team owns **3 entries** in the catalog:

| Name | Type | Description |
|------|------|-------------|
| vw_sales_by_customer | View | Revenue summaries per customer segment |
| qry_top_customers_join | Query | Top 100 customers by LTV |
| vw_product_performance | View | Monthly product performance across regions |

All entries are in the \`prod_dwh\` database. You can view their full details in the Catalog tab. Shall I look for related tables that analytics commonly joins with?`,
    timestamp: "10:26 AM",
  },
  {
    id: "5",
    role: "user",
    content: "What tags are most commonly used in the catalog?",
    timestamp: "10:28 AM",
  },
  {
    id: "6",
    role: "assistant",
    content: `Based on the current catalog, here are the **most frequently used tags**:

| Tag | Count | 
|-----|-------|
| join | 5 entries |
| customers | 5 entries |
| sales | 4 entries |
| master-data | 3 entries |
| monthly | 2 entries |
| marketing | 2 entries |

The **join** and **customers** tags are the most prevalent, which suggests the team frequently builds cross-domain queries linking transactional and CRM data. Would you like me to find all entries with a specific tag?`,
    timestamp: "10:28 AM",
  },
];

export const ALL_TAGS = [
  "sales", "orders", "customers", "crm", "join", "aggregated", "revenue",
  "finance", "monthly", "products", "inventory", "master-data", "ranking",
  "marketing", "campaigns", "funnel", "conversion", "support", "csat",
  "churn", "ml", "geography", "lookup", "transactional",
];
