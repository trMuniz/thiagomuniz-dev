import type { Lang } from "./content";

export type Block =
  | { h: string }
  | { p: string }
  | { code: string }
  | { ul: string[] };

export interface PostText {
  title: string;
  description: string;
  body: Block[];
}

export interface Post {
  slug: string;
  date: string; // ISO yyyy-mm-dd
  tags: string[];
  repo: string;
  en: PostText;
  pt: PostText;
}

export const blogUi = {
  en: {
    kicker: "Blog",
    title: "Notes from the workbench.",
    lede: "Short, honest notes on how I build and test software — drawn from the two public projects on this site, not from a content calendar.",
    readPost: "Read the post",
    backToBlog: "← All posts",
    codeOnGithub: "Code on GitHub",
    publishedOn: "Published",
    byline: "Thiago Muniz · Java Software Engineer · QA Automation Engineer",
    minutes: "min read",
  },
  pt: {
    kicker: "Blog",
    title: "Notas da bancada.",
    lede: "Notas curtas e honestas sobre como construo e testo software — tiradas dos dois projetos públicos deste site, não de um calendário de conteúdo.",
    readPost: "Ler o post",
    backToBlog: "← Todos os posts",
    codeOnGithub: "Código no GitHub",
    publishedOn: "Publicado em",
    byline: "Thiago Muniz · Engenheiro de Software Java · Engenheiro de Automação de QA",
    minutes: "min de leitura",
  },
} as const;

export function readingMinutes(post: Post, lang: Lang): number {
  const words = post[lang].body
    .map((b) => ("p" in b ? b.p : "h" in b ? b.h : "ul" in b ? b.ul.join(" ") : ""))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export function formatDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(
    lang === "pt" ? "pt-BR" : "en-US",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }
  );
}

export const posts: Post[] = [
  {
    slug: "selenium-java-framework",
    date: "2026-12-24",
    tags: ["Selenium", "Java", "JUnit 5", "REST-assured", "GitHub Actions"],
    repo: "https://github.com/trMuniz/selenium-java-automation-framework",
    en: {
      title: "How I built my Selenium + Java automation framework",
      description:
        "Page Object Model, JUnit 5, REST-assured, screenshot-on-failure and GitHub Actions CI — the decisions behind my public 14-test framework, and why each one is there.",
      body: [
        { p: "When I decided to put a public project on this site, I didn't want a tutorial exercise. I wanted the same shape of framework I have built for clients in banking, energy and telecom — small enough to read in one sitting, structured the way a real suite is structured. This is that framework: Java 17, Selenium WebDriver, JUnit 5 and REST-assured, 14 tests, green in GitHub Actions on every push." },
        { h: "Page Object Model, because locators rot" },
        { p: "Every screen gets a page class that owns its locators and exposes actions in the language of the user — loginAs, addToCart, checkout — not clicks and keys. When the UI changes, one file changes. Tests read like the scenario they verify, which matters when a failure lands in CI at 2 a.m. and someone has to understand it fast." },
        { code: "var inventory = new LoginPage(driver)\n    .loginAs(\"standard_user\", \"secret_sauce\");\ninventory.addItemToCart(\"Sauce Labs Backpack\");\nassertEquals(\"1\", inventory.cartBadgeCount());" },
        { h: "Explicit waits, never sleep" },
        { p: "The fastest way to make a suite flaky is Thread.sleep. This framework waits on conditions — element visible, clickable, text present — with a single explicit-wait helper. A test that cries wolf trains the team to ignore red builds, and a suite nobody trusts is worse than no suite. Flaky is a defect, and I treat it that way." },
        { h: "UI and API in the same suite" },
        { p: "Nine UI tests drive SauceDemo end to end: authentication (including the locked-out user), cart, sorting, checkout. Five API tests cover JSONPlaceholder contracts with REST-assured. That split is deliberate. UI tests prove the journey a user takes; API tests pin the contracts underneath it, faster and with less noise. In client work the ratio shifts, but both layers always exist." },
        { h: "Failure should explain itself" },
        { p: "On failure, the framework captures a screenshot and attaches it to the report; in CI those screenshots and reports are archived as build artifacts. Headless Chrome keeps runs fast and identical between my machine and the pipeline. Selenium Manager resolves the driver, so there is no checked-in binary to go stale." },
        { h: "CI is the point" },
        { p: "All 14 tests run in GitHub Actions on every push. Tests that run after release are archaeology — the suite earns its place by gating changes while they are still cheap to fix. If you open the repository, the badge at the top is the whole argument: green, every push, no babysitting." },
        { p: "It is a personal project, and I label it that way. But every decision in it is one I have defended in production suites — and can walk through in an interview." },
      ],
    },
    pt: {
      title: "Como construí meu framework de automação Selenium + Java",
      description:
        "Page Object Model, JUnit 5, REST-assured, screenshot em caso de falha e CI no GitHub Actions — as decisões por trás do meu framework público de 14 testes, e o porquê de cada uma.",
      body: [
        { p: "Quando decidi colocar um projeto público neste site, não queria um exercício de tutorial. Queria o mesmo formato de framework que construí para clientes em bancos, energia e telecom — pequeno o bastante para ler de uma vez, estruturado como uma suíte real é estruturada. Esse é o framework: Java 17, Selenium WebDriver, JUnit 5 e REST-assured, 14 testes, verde no GitHub Actions a cada push." },
        { h: "Page Object Model, porque locator apodrece" },
        { p: "Cada tela tem uma classe de página que concentra seus locators e expõe ações na linguagem do usuário — loginAs, addToCart, checkout — não cliques e teclas. Quando a UI muda, um arquivo muda. Os testes se leem como o cenário que verificam, o que importa quando uma falha cai no CI às 2h da manhã e alguém precisa entendê-la rápido." },
        { code: "var inventory = new LoginPage(driver)\n    .loginAs(\"standard_user\", \"secret_sauce\");\ninventory.addItemToCart(\"Sauce Labs Backpack\");\nassertEquals(\"1\", inventory.cartBadgeCount());" },
        { h: "Esperas explícitas, nunca sleep" },
        { p: "O jeito mais rápido de deixar uma suíte instável é Thread.sleep. Este framework espera por condições — elemento visível, clicável, texto presente — com um único helper de espera explícita. Um teste que grita lobo treina a equipe a ignorar builds vermelhos, e uma suíte em que ninguém confia é pior que suíte nenhuma. Teste instável é defeito, e trato assim." },
        { h: "UI e API na mesma suíte" },
        { p: "Nove testes de UI percorrem o SauceDemo de ponta a ponta: autenticação (incluindo o usuário bloqueado), carrinho, ordenação, checkout. Cinco testes de API cobrem contratos do JSONPlaceholder com REST-assured. Essa divisão é deliberada. Testes de UI provam a jornada do usuário; testes de API fixam os contratos por baixo dela, mais rápido e com menos ruído. No trabalho para clientes a proporção muda, mas as duas camadas sempre existem." },
        { h: "A falha deve se explicar" },
        { p: "Em caso de falha, o framework captura um screenshot e o anexa ao relatório; no CI, screenshots e relatórios são arquivados como artefatos do build. Chrome headless mantém as execuções rápidas e idênticas entre minha máquina e o pipeline. O Selenium Manager resolve o driver, então não há binário versionado para ficar velho." },
        { h: "O CI é o ponto" },
        { p: "Todos os 14 testes rodam no GitHub Actions a cada push. Testes que rodam depois do release são arqueologia — a suíte merece seu lugar ao bloquear mudanças enquanto ainda são baratas de corrigir. Se você abrir o repositório, o badge no topo é o argumento inteiro: verde, a cada push, sem ninguém vigiando." },
        { p: "É um projeto pessoal, e rotulo assim. Mas cada decisão nele é uma que já defendi em suítes de produção — e que consigo detalhar numa entrevista." },
      ],
    },
  },
  {
    slug: "spring-boot-task-api",
    date: "2026-12-24",
    tags: ["Spring Boot", "Java", "REST API", "Swagger", "Testing"],
    repo: "https://github.com/trMuniz/spring-boot-task-api",
    en: {
      title: "A layered Spring Boot API, built like a client backend",
      description:
        "DTOs at the boundary, Bean Validation, one global error shape, pagination and filtering, Swagger/OpenAPI and 32 tests — what my Spring Boot Task API shows about the developer side of my work.",
      body: [
        { p: "People who meet me through automation sometimes assume the development years are behind me. They aren't. I spent a decade building Java backends before specializing in testing them, and this project is the proof I keep current: a REST API for tasks, Java 17 and Spring Boot 3.3.5, built the way I built backends for clients — then tested the way I test them." },
        { h: "Layers with a job each" },
        { p: "Controller, service, repository. The controller speaks HTTP and nothing else; the service owns the rules; the repository owns persistence. That separation is not ceremony — it is what lets each layer be tested at its own level, and what keeps a change in one place from leaking into three." },
        { h: "DTOs at the boundary, validation on entry" },
        { p: "Entities never leave the building. Requests and responses are DTOs, and Bean Validation rejects bad input at the door with field-level messages, before it can become a confusing failure deeper in the stack." },
        { code: "public record TaskRequest(\n    @NotBlank @Size(max = 120) String title,\n    @Size(max = 500) String description,\n    TaskStatus status) {}" },
        { h: "One error shape, everywhere" },
        { p: "A single global exception handler turns validation errors, missing resources and conflicts into the same JSON shape. Clients — and the people debugging them — should never have to guess which of four error formats an endpoint chose today." },
        { h: "The details that separate a demo from a backend" },
        { ul: [
          "Full CRUD with pagination and filtering by status, so list endpoints behave under real data volumes.",
          "Swagger/OpenAPI documentation generated from the code, so the contract is always the one running.",
          "Actuator health checks, because an API you cannot observe is an API you operate blind.",
          "H2 database for a zero-setup run — clone, mvn verify, done.",
        ] },
        { h: "32 tests, because I am who I am" },
        { p: "Twelve unit tests on the service rules, nineteen MockMvc integration tests on the HTTP contract, one context test. All of them run in GitHub Actions on every push. A developer who writes his own safety net ships differently: the tests are not there to impress, they are there so the next change is boring." },
        { p: "It is a personal project, labeled as one. But the habits in it — boundaries, validation, consistent errors, tests in CI — are exactly the habits twelve years of enterprise delivery put there." },
      ],
    },
    pt: {
      title: "Uma API Spring Boot em camadas, construída como backend de cliente",
      description:
        "DTOs na borda, Bean Validation, um único formato de erro, paginação e filtro, Swagger/OpenAPI e 32 testes — o que minha Spring Boot Task API mostra do lado desenvolvedor do meu trabalho.",
      body: [
        { p: "Quem me conhece pela automação às vezes supõe que os anos de desenvolvimento ficaram para trás. Não ficaram. Passei uma década construindo backends Java antes de me especializar em testá-los, e este projeto é a prova que mantenho atual: uma API REST de tarefas, Java 17 e Spring Boot 3.3.5, construída do jeito que construí backends para clientes — e testada do jeito que os testo." },
        { h: "Camadas, cada uma com seu trabalho" },
        { p: "Controller, service, repository. O controller fala HTTP e nada mais; o service é dono das regras; o repository é dono da persistência. Essa separação não é cerimônia — é o que permite testar cada camada no seu nível, e o que impede uma mudança num lugar de vazar para três." },
        { h: "DTOs na borda, validação na entrada" },
        { p: "Entidades nunca saem do prédio. Requisições e respostas são DTOs, e o Bean Validation rejeita entrada inválida na porta, com mensagens por campo, antes que ela vire uma falha confusa mais fundo na pilha." },
        { code: "public record TaskRequest(\n    @NotBlank @Size(max = 120) String title,\n    @Size(max = 500) String description,\n    TaskStatus status) {}" },
        { h: "Um formato de erro, em todo lugar" },
        { p: "Um único tratador global de exceções transforma erros de validação, recursos inexistentes e conflitos no mesmo formato JSON. Clientes — e quem os depura — nunca deveriam adivinhar qual dos quatro formatos de erro um endpoint escolheu hoje." },
        { h: "Os detalhes que separam demo de backend" },
        { ul: [
          "CRUD completo com paginação e filtro por status, para endpoints de listagem se comportarem com volume real de dados.",
          "Documentação Swagger/OpenAPI gerada do código, para o contrato ser sempre o que está rodando.",
          "Health checks do Actuator, porque uma API que você não observa é uma API que você opera cego.",
          "Banco H2 para rodar sem setup — clonar, mvn verify, pronto.",
        ] },
        { h: "32 testes, porque eu sou quem eu sou" },
        { p: "Doze testes unitários nas regras do service, dezenove testes de integração com MockMvc no contrato HTTP, um teste de contexto. Todos rodam no GitHub Actions a cada push. Um desenvolvedor que escreve a própria rede de segurança entrega diferente: os testes não estão lá para impressionar, estão lá para a próxima mudança ser entediante." },
        { p: "É um projeto pessoal, rotulado como tal. Mas os hábitos nele — fronteiras, validação, erros consistentes, testes no CI — são exatamente os hábitos que doze anos de entrega empresarial colocaram lá." },
      ],
    },
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
