# Ayman Patel

Software Engineer | TypeScript, Python & Production Security

London, UK | +44 7900 626876 | ayman.patel97@gmail.com

[LinkedIn](https://linkedin.com/in/aymanapatel) | [GitHub](https://github.com/aymanapatel) | [Portfolio](https://patelofthought.com/me)

## Professional Summary

Software engineer with 6+ years at Mastercard building production applications in TypeScript, React and Java/Spring. Delivered a microfrontend platform enabling 10+ teams to release independently, remediated application-security findings, and owned delivery through production support. Completed the Nebius AI Engineering Fellowship, building Python/PyTorch systems with Docker and Kubernetes and improving LLM inference speed by 6.69x. Combines end-to-end product ownership with hands-on AI engineering and performance analysis.

## Education

- **MSc Advanced Computer Science**, Queen Mary University of London, London, UK | September 2025 - September 2026

- **Bachelor of Computer Science | GPA: 7.9/10**, Sardar Vallabhbhai Institute of Technology, Surat, India | July 2015 - May 2019

## Work Experience

### Nebius Academy - AI Engineering Fellow

London, UK | March 2026 - May 2026

- Built transformer models in Python/PyTorch and improved LLM inference speed by **6.69x**, reducing generation time from 0.943s to 0.141s for 128 tokens through KV caching and preallocated buffers.

- Containerised training pipelines with **Docker** and ran distributed training across 2 Nvidia H100 nodes on Kubernetes; version-controlled job configuration for reproducible experiments.

- Ran learning-rate and batch-size grid searches for sentiment classification; profiled GPU kernels with torch.profiler and CUDA events to distinguish memory and compute bottlenecks.

- Built a LangGraph ReAct research agent with dataflow integrity checks that verified numbers against tool-call logs, catching fabricated outputs before they reached the user.

### Mastercard - Senior Software Engineer

Vadodara, India | March 2024 - August 2025

- Drove a **React/TypeScript microfrontend platform** with Webpack Module Federation, enabling **10+ product teams** to deploy independently and cutting release coordination from days to hours.

- Owned the payment workstream for a team-delivered B2B subscription capability: integrated React/JavaScript hosted payment fields with Java/Spring session-token services for tokenised recurring payments, then shipped and supported it in production.

- Improved UI load performance by **30%** through Akamai CDN delivery; instrumented client traces and web vitals with Grafana and OpenTelemetry to track regressions.

- Implemented Resilience4j circuit-breaker and retry patterns across **5+ microservices**, reducing cascading failures during downstream outages and improving system availability by **15%**.

- Translated product requirements into technical specifications and user stories across countries; owned Jenkins delivery and diagnosed incidents with Splunk and Dynatrace, reducing resolution time from days to hours.

### Mastercard - Software Engineer II

Vadodara, India | March 2022 - February 2024

- Built greenfield React/TypeScript and Java/Spring applications; secured service calls with Spring Security and OAuth 2.0, and remediated **OWASP Top 10** risks and penetration-test findings.

- Wrote Jest/React Testing Library unit tests and Playwright/Cypress end-to-end tests, achieving **95% test coverage**; cut the CI end-to-end suite from 8 hours to 3 hours through parallel execution, test splitting and caching.

- Created Figma prototypes in **2 days** without a dedicated UX designer to agree product flows with stakeholders; profiled JVM services with flame graphs and garbage-collection diagnostics.

### Mastercard - Software Engineer I

Vadodara, India | July 2019 - February 2022

- Designed REST APIs to automate Camunda workflows, modelling business logic with BPMN, DMN and CMMN standards.

- Developed and maintained a Hardware Security Module (HSM) integration for MDES mobile encryption and tokenisation, securing card-data transmission across payment flows.

- Reviewed penetration-test reports, prioritised findings by risk and delivered remediation to meet enterprise security standards; built Angular.js deployment pipelines with Grunt.js and Jenkins.

### Mastercard - Software Engineering Intern

Vadodara, India | January 2019 - June 2019

- Built the MDES CardArt image-serving backend with Spring WebFlux and Reactive Streams for non-blocking delivery; compressed images with ImageMagick to reduce payload size and response times.

- Practised test-driven development to define service behaviour before implementation, prevent regressions and support safe refactoring.

## Selected Projects

### Research Intelligence Platform

{Tech: Europe} | Most Secure Build | June 2026

- Built a platform turning scientific papers into investor-ready intelligence. An AI research agent expanded plain-English queries into scientific keywords, searched PubMed and OpenAlex via Tavily, and returned target, disease, mechanism and commercial-viability scorecards.

- Saved corresponding authors as leads in Attio CRM and added one-click R&D brief generation and a voice agent for hands-free review.

- Received Aikido Security's **Most Secure Build** recognition, with **zero issues detected** in the codebase.

### Phantom Fraud

Fraud-detection prototype | Encode Hackathon, 3rd place | 2025

- Built an AI-powered financial risk engine for Solana using Solana CLI, OpenRouter and Helius APIs to fetch and parse on-chain transactions and detect wash-trading patterns.

- Designed heuristics for circular wallet flows, buyer-diversity concentration and repeated token swaps to flag inorganic trading volume.

### [Web Accessibility Repair Platform](https://github.com/aymanapatel/rl-a11y)

Python, FastAPI, React, Playwright

- Architected an end-to-end platform using LLM-guided Browser Use and Playwright to collect aligned HTML, axe-core, accessibility-tree, visual and screenshot data for **704 webpages**.

- Trained routed GAT/GraphSAGE specialists and generated schema-constrained repairs through FastAPI/React, improving page-level F1 by **34.1 points** and rule-level F1 by **30.6 points** over the initial architecture.

### [Repository Summarizer](https://github.com/aymanapatel/nebius-project)

Python, FastAPI, LLMs, AST, Tree-sitter

- Built a service that generates human-readable GitHub repository summaries; extracted code skeletons with AST and Tree-sitter, prioritised source files and assembled context within a **7000-token** budget.

- Secured admission to the Nebius AI Engineering Fellowship with this project.

## Technical Skills

- **Languages:** TypeScript, JavaScript, Python, Java

- **Application engineering:** React, Redux Toolkit, RTK Query, Webpack Module Federation, Spring, FastAPI, REST APIs

- **Security:** Spring Security, OAuth 2.0, OWASP Top 10 remediation, HSM integration, tokenisation

- **Cloud & containers:** Docker, Kubernetes, AWS (S3, Lambda, EC2), Jenkins, Terraform

- **Data & AI:** PostgreSQL, Redis, Kafka, PyTorch, Scikit-learn, Pandas, LLMs

- **Testing:** Jest, React Testing Library, Playwright, Cypress, JUnit, Mockito, Testcontainers

- **Performance & observability:** k6, InfluxDB, Grafana, OpenTelemetry, Dynatrace, Splunk, torch.profiler, CUDA profiling

## Technical Writing

- Published **40+ technical articles** on AI/LLM systems, observability and distributed data infrastructure, explaining production trade-offs; work featured in industry newsletters, including the eBPF newsletter.

- Authored company-wide accessibility and microfrontend whitepapers that received CTO recognition, became internal engineering references and were circulated to **200 engineers**.

[Blog](https://patelofthought.com/blog)
