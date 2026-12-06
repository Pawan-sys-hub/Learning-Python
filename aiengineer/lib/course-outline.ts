/**
 * The shape of the whole 12-month course.
 *
 * This static outline powers the sidebar, the roadmap page and the landing
 * timeline. In build-phase 3 the same data moves into MySQL (via the seed
 * script) and progress/locking is added on top of it.
 */

export type OutlineModule = {
  code: string; // e.g. "1.1"
  slug: string;
  title: string;
  topics: string[];
};

export type OutlinePhase = {
  number: number;
  slug: string;
  title: string;
  months: string;
  goal: string;
  modules: OutlineModule[];
  projects: string[];
};

export const courseOutline: OutlinePhase[] = [
  {
    number: 1,
    slug: "phase-1-python-foundations",
    title: "Python & Foundations",
    months: "Months 1–2",
    goal: "Write clean Python, use Git and APIs, and understand the maths and statistics behind AI.",
    modules: [
      {
        code: "1.1",
        slug: "python-basics",
        title: "Python basics",
        topics: [
          "Setup (Python, VS Code, terminal)",
          "Variables & data types",
          "input/print & f-strings",
          "Type conversion",
          "Operators",
          "Conditions (if/elif/else, truthy/falsy)",
          "for loops & range",
          "while, break, continue",
          "Functions (params, return, defaults, scope, *args/**kwargs, lambda)",
        ],
      },
      {
        code: "1.2",
        slug: "data-structures",
        title: "Data structures",
        topics: [
          "Lists & slicing",
          "Copying & references",
          "Tuples & unpacking",
          "Sets",
          "Dictionaries",
          "Strings & methods",
          "Comprehensions",
        ],
      },
      {
        code: "1.3",
        slug: "problem-solving-patterns",
        title: "Problem-solving patterns",
        topics: [
          "Counters & accumulators",
          "Min/max tracking",
          "Searching & filtering",
          "Frequency counting",
          "Removing duplicates in order",
          "Second-largest without sort",
        ],
      },
      {
        code: "1.4",
        slug: "files-errors-modules",
        title: "Files, errors, modules",
        topics: [
          "File I/O & with",
          "CSV & JSON",
          "Exceptions (try/except/else/finally, raise, custom errors)",
          "Modules & packages",
          '__name__ == "__main__"',
          "venv, pip, requirements.txt",
        ],
      },
      {
        code: "1.5",
        slug: "oop",
        title: "Object-oriented programming",
        topics: [
          "Classes & objects",
          "__init__ & self",
          "Instance vs class attributes",
          "Encapsulation",
          "Inheritance & super()",
          "Polymorphism",
          "Composition",
          "Dunder methods (__str__, __repr__, __eq__)",
          "Dataclasses",
        ],
      },
      {
        code: "1.6",
        slug: "engineering-habits",
        title: "Engineering habits",
        topics: [
          "Debugging & tracebacks",
          "Logging",
          "pytest basics",
          "Clean code & project structure",
          "Terminal basics",
          "Git & GitHub",
        ],
      },
      {
        code: "1.7",
        slug: "apis-web-basics",
        title: "APIs & web basics",
        topics: [
          "HTTP (methods, status codes, headers, JSON)",
          "requests/httpx (timeouts, errors, pagination, rate limits)",
          "API keys & .env",
          "FastAPI intro (routes, Pydantic models, docs)",
        ],
      },
      {
        code: "1.8",
        slug: "maths-for-ai",
        title: "Maths for AI",
        topics: [
          "Functions, exponents, logs",
          "Vectors & matrices",
          "Dot product & matrix multiplication",
          "Norms, distance, cosine similarity",
          "Derivatives, gradients, chain rule (intuition)",
          "Loss & gradient descent intuition",
        ],
      },
      {
        code: "1.9",
        slug: "statistics-probability",
        title: "Statistics & probability",
        topics: [
          "Mean/median/mode, variance, std, percentiles, outliers",
          "Probability rules, conditional probability, Bayes",
          "Distributions (Bernoulli, binomial, normal)",
          "Sampling",
          "Correlation vs causation",
          "Train/validation/test split & data leakage",
        ],
      },
    ],
    projects: [
      "Library Management System",
      "Expense Tracker (CSV/JSON)",
      "Student Management System",
      "Weather Dashboard (API)",
      "Calculator API (FastAPI)",
      "Statistics notebook",
    ],
  },
  {
    number: 2,
    slug: "phase-2-data-science-ml",
    title: "Data Science & Classical ML",
    months: "Months 3–4",
    goal: "Clean and explore real data, use SQL, and train and evaluate classical ML models.",
    modules: [
      {
        code: "2.1",
        slug: "numpy",
        title: "NumPy",
        topics: [
          "ndarray, shape, dtype",
          "Indexing & slicing",
          "Reshaping",
          "Vectorised maths & broadcasting",
          "Boolean masks",
          "Aggregations",
          "Random numbers",
        ],
      },
      {
        code: "2.2",
        slug: "pandas",
        title: "Pandas",
        topics: [
          "Series & DataFrame",
          "Loading CSV/Excel/SQL",
          "Inspecting data",
          "Missing values, duplicates, dates, outliers",
          "Filter, sort, groupby, aggregate",
          "Merge & join",
          "Exporting",
        ],
      },
      {
        code: "2.3",
        slug: "visualisation",
        title: "Visualisation",
        topics: [
          "Matplotlib line/bar/hist/scatter/box",
          "Labels, units, good chart habits",
          "EDA workflow",
        ],
      },
      {
        code: "2.4",
        slug: "sql",
        title: "SQL",
        topics: [
          "SELECT/WHERE/ORDER BY/LIMIT",
          "GROUP BY/HAVING",
          "Joins",
          "Keys, constraints, indexes",
          "Transactions",
          "Python + SQL + Pandas",
        ],
      },
      {
        code: "2.5",
        slug: "ml-workflow",
        title: "ML workflow",
        topics: [
          "Problem framing",
          "Features, labels, baselines",
          "Splits & cross-validation",
          "Preprocessing pipelines (impute, encode, scale)",
        ],
      },
      {
        code: "2.6",
        slug: "algorithms",
        title: "Algorithms",
        topics: [
          "Linear regression",
          "Logistic regression",
          "KNN",
          "Decision trees",
          "Random forests",
          "Gradient boosting",
          "K-means",
          "PCA intro",
        ],
      },
      {
        code: "2.7",
        slug: "evaluation",
        title: "Evaluation",
        topics: [
          "MAE/MSE/RMSE/R²",
          "Accuracy, precision, recall, F1, confusion matrix, ROC-AUC",
          "Overfitting, regularisation, bias/variance",
          "Hyperparameter tuning",
          "Leakage, imbalance, fairness, error analysis",
        ],
      },
    ],
    projects: [
      "Nepal-relevant EDA report",
      "SQL sales analytics",
      "House Price Prediction",
      "Spam Detection",
      "Fake News Detection",
      "Customer Churn",
    ],
  },
  {
    number: 3,
    slug: "phase-3-deep-learning",
    title: "Deep Learning with PyTorch",
    months: "Months 5–6",
    goal: "Build, train and fine-tune neural networks for text and images with PyTorch.",
    modules: [
      {
        code: "3.1",
        slug: "tensors-nn-basics",
        title: "Tensors & neural-net basics",
        topics: [
          "Tensors, shapes, devices",
          "Neuron, activations, layers",
          "Forward pass, loss, backprop",
          "Optimisers (SGD, Adam)",
          "Training & validation loops",
        ],
      },
      {
        code: "3.2",
        slug: "training-well",
        title: "Training well",
        topics: [
          "Batches, epochs, learning rate",
          "Dropout, weight decay, early stopping",
          "Checkpoints",
          "Reproducibility & experiment tracking",
        ],
      },
      {
        code: "3.3",
        slug: "architectures",
        title: "Architectures",
        topics: [
          "MLPs",
          "CNNs (convolution, pooling, channels)",
          "RNN/LSTM/GRU",
          "Why transformers",
          "Transfer learning & fine-tuning",
        ],
      },
      {
        code: "3.4",
        slug: "applied-dl",
        title: "Applied deep learning",
        topics: [
          "Data augmentation & normalisation",
          "Inference & latency",
          "Intro NLP (tokenisation, embeddings, attention)",
          "Intro CV (classification, detection, segmentation, OCR)",
          "Model cards, licences, bias",
        ],
      },
    ],
    projects: [
      "Digit Recognition",
      "Cat vs Dog Classifier",
      "Plant Disease Detection (transfer learning)",
    ],
  },
  {
    number: 4,
    slug: "phase-4-llm-engineering",
    title: "LLM Engineering",
    months: "Months 7–8",
    goal: "Build reliable apps on top of large language models: prompting, tools, embeddings and RAG.",
    modules: [
      {
        code: "4.1",
        slug: "llm-foundations",
        title: "LLM foundations",
        topics: [
          "Tokens, context windows, temperature",
          "Instruction layers & prompt structure",
          "Prompting for extraction/classification/summarisation",
          "Structured outputs & JSON schema",
        ],
      },
      {
        code: "4.2",
        slug: "model-apis",
        title: "Working with model APIs",
        topics: [
          "API calls, streaming, retries, timeouts",
          "Token usage, latency, cost",
          "Tool/function calling",
          "Provider service layer (OpenAI, Gemini, Anthropic)",
          "Hallucinations, grounding, human review",
        ],
      },
      {
        code: "4.3",
        slug: "embeddings-rag",
        title: "Embeddings & RAG",
        topics: [
          "Embeddings & cosine similarity",
          "Parsing & chunking",
          "Vector stores (ChromaDB, FAISS)",
          "Full RAG pipeline",
          "Reranking & citations",
          "Evaluating retrieval",
          "RAG security (prompt injection, access control)",
        ],
      },
      {
        code: "4.4",
        slug: "frameworks-protocols",
        title: "Frameworks & protocols",
        topics: [
          "LangChain basics",
          "LlamaIndex basics",
          "MCP (client/server, tool permissions)",
          "Agents and their risks",
        ],
      },
    ],
    projects: [
      "AI Email Writer",
      "AI Grammar & Explanation Tool",
      "AI Interview Coach",
      "AI Study Assistant",
      "Chat with PDF",
      "Resume Analyzer",
      "AI Research Assistant",
    ],
  },
  {
    number: 5,
    slug: "phase-5-backend-mlops",
    title: "AI Backend, Deployment & MLOps",
    months: "Months 9–10",
    goal: "Ship AI features as secure, tested, monitored backend services.",
    modules: [
      {
        code: "5.1",
        slug: "fastapi-architecture",
        title: "FastAPI architecture",
        topics: [
          "Routers, schemas, services, repositories",
          "Validation & error handling",
          "Auth (JWT, roles, password hashing)",
          "Async, background tasks, uploads, pagination, rate limiting",
          "Testing with mocks",
        ],
      },
      {
        code: "5.2",
        slug: "postgresql-modelling",
        title: "PostgreSQL & data modelling",
        topics: [
          "Modelling, constraints, indexes",
          "Transactions & migrations",
          "Storing AI results & audit logs",
          "pgvector intro",
        ],
      },
      {
        code: "5.3",
        slug: "docker-deployment",
        title: "Docker & deployment",
        topics: [
          "Images, containers, Dockerfile, Compose",
          "Env config & secrets",
          "Deploying (Render, AWS basics)",
          "HTTPS, CORS, limits",
        ],
      },
      {
        code: "5.4",
        slug: "mlops-monitoring",
        title: "MLOps & monitoring",
        topics: [
          "CI (lint, test)",
          "Versioning code, data, models",
          "Experiment tracking",
          "Monitoring latency, errors, cost, drift",
          "Rollback plans",
        ],
      },
    ],
    projects: [
      "AI Customer Support Bot",
      "AI Travel Planner",
      "AI Meeting Summarizer",
      "AI Business Assistant",
    ],
  },
  {
    number: 6,
    slug: "phase-6-portfolio-career",
    title: "Portfolio, Capstone & Career",
    months: "Months 11–12",
    goal: "Finish a capstone, polish a portfolio and get ready for internships and junior roles.",
    modules: [
      {
        code: "6.1",
        slug: "portfolio",
        title: "Portfolio",
        topics: [
          "Choosing 3–5 strong projects",
          "Great READMEs",
          "Demos & screenshots",
          "GitHub profile",
          "CV & LinkedIn",
        ],
      },
      {
        code: "6.2",
        slug: "capstone",
        title: "Capstone",
        topics: [
          "Problem & user definition",
          "Architecture design",
          "Evaluation criteria",
          "Security & privacy",
          "Launch & documentation",
        ],
      },
      {
        code: "6.3",
        slug: "job-readiness",
        title: "Job readiness",
        topics: [
          "Python & SQL interview practice",
          "ML & DL concept questions",
          "RAG & LLM system design",
          "Project walkthrough practice",
          "Applying for internships in Kathmandu Valley and junior roles",
        ],
      },
    ],
    projects: ["AI SaaS Platform", "Multi-Agent AI Assistant", "Nepal AI Super App"],
  },
];

export const totalModules = courseOutline.reduce((n, p) => n + p.modules.length, 0);
export const totalTopics = courseOutline.reduce(
  (n, p) => n + p.modules.reduce((m, mod) => m + mod.topics.length, 0),
  0,
);
export const totalProjects = courseOutline.reduce((n, p) => n + p.projects.length, 0);
