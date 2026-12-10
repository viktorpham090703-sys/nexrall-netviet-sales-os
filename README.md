# Enterprise Sales OS
### An Integrated Business Information System for B2B Sales Operations

> An Enterprise Sales Operations Platform which connects CRM, Workflow Execution, Analytics, Learning and Administration all in one Progressive Web Application.

**Enterprise Sales OS** is a Business Information System that is designed to provide the ability to structure and digitalise the operation life cycle of a B2B sales organisation. This includes Customer Management, Pipeline Tracking, Task Execution, Reporting, Learning Workflows and Administration.

It is a professional organisational based project looking at how business needs and processes can be turned into a role-based information system using web technologies and Cloud based services.



## 1. Project Overview

| Attribute | Description |
|---|---|
| Project | Enterprise Sales OS |
| Category | Enterprise Information Systems / Sales Operations |
| Application Type | Full-stack Progressive Web Application |
| Business Domain | B2B Sales Management and Operations |
| Architecture | Client–Server / RESTful API |
| Frontend | Vanilla JavaScript, HTML, CSS |
| Backend | Cloudflare Workers |
| Database | Cloudflare D1 (SQLite-based relational database) |
| Deployment Platform | Cloudflare |
| Development Environment | Node.js 20+, npm, Wrangler |

### The Business Problem

Enterprise Sales Operations System consist of many related activities, including CRM, opportunities, tasks, performance, training and approvals etc, where these are managed via separate tools or manual means the organisation can suffer from poor information linkage, inconsistent process, lack of visibility and poor co-ordination between staff and management. Enterprise Sales Operation System brings all of these together into a single information system with structured data and role based applications with workflow driven functionality.

### Project Objectives

- Digitalization and Centralization of key sales activities in the B2B environment.
- Process management using workflow at some level in the selling process.
- Make the process more visible as well as its performance.
- Storing information in a relational database that can be easily managed through reports and administration.
- Focusing on AI-driven processes as well as application architecture in the cloud.


##2. System Modules & Functionalities

The application consists of 6 integrated modules as follows:

| **Module**  | **Functionality**                                           |
|-------------|------------------------------------------------------------|
| **Home**    | Personal / Team Dashboard’s, KPI’s, Pipeline summaries, Alerts/Notifications etc. |
| **Sales**   | CRM, Customer / Contact, Partner Attribution, Leads, Pipelines, Tender process, Business Plans, Quotes, Contracts / Approvals etc. |
| **Work**    | Assignments, Acceptance SLA’s, Activities, Work calendars, Daily / Weekly Reports etc. |
| **Training**| Role Based Training path, Lessons / Quizzes, unlockable content, Progress etc. |
| **Reports** | Sales Performance, Pipelines, KPI’s, Commissions, Operations etc. |
| **System**  | User Admin, Roles / Features / Actions, Org Structure, Templates, AI, SalesKit etc.

### Selected Business Workflows

**Sales Pipeline Management**
- Customer, contact, lead, and opportunity management.
- A standard 14-stage sales pipeline, alongside a separate tender workflow.
- Deal follow-up SLAs and weighted pipeline views.
- Quote and contract workflows with configurable approval steps.

**Work and Performance Management**
- Task assignment and acceptance tracking.
- Activity and calendar-oriented work management.
- Daily and weekly reporting workflows.
- KPI, commission, and operational performance views.

**Employee Development**
- Role-based learning paths.
- Structured lessons and quizzes.
- Sequential learning progression and completion tracking.

**Administrative Governance**
- User and organizational management.
- Role-based permissions and feature/action authorization.
- Audit records for supported sensitive operations.
- Product and Sales Kit administration.



## 3. Academic Perspective: Business Information Systems

This project provides an example of taking organisational needs and turning them into an operational Information System.

### 3.1 Business Process Analysis

The system looks at the various business processes that are inter-related throughout the Lead to Revenue cycle.

Some of the key areas include:
- Identifying what the entity is, who the actors are and their responsibility.
- Structuring interactions between Sales Executive and Mangagerial positions.
- Defining task hand-offs, acceptance requirements, and follow-up rules.
- Representing approval workfows and exception paths.
- Connecting operational activities with repirts and KIPs.

### 3.2 Information Systems Design

The application shows how all the above (business process, data structure, application logic and organisational control) can be integrated together.

The design takes into account:
- The separation of application responsibility into different business areas.
- Role based access to information and functionality.
- Data flow between the front end and back end.
- Centralised business rule processing and validation.
- Integration of operations with reporting.

### 3.3 3.3 Data Modelling & Information Management

CloudFlare D1 is utilized for the Relational Data Layer for the Application Operational Information.

Data Model includes the below Entities:
- Customers, Contacts, Partners, Leads
- Sales Opportunities & Deals
- Quotes & Contracts
- Tasks, Activities, Reports
- KPI’s & Commissions
- Training Materials & Progress
- User Sessions & Audit

In the project, the data validation and ownership rules at the API layer are included for helping to ensure consistency for the various Business Objects.

### 3.4 Applied Research and Future Development Possibilities

The system provides the grounds for research into:
- Enterprise Information Systems.
- Business Process Management and Workflow Automation.
- Relational Data Modeling and Database Governance.
- Business Analytics and Measurement of Performance of Operational Processes.
- Intelligent Information Systems and Business Workflow Supported by AI.

Future areas of research may include examining efficiency of workflows, performance measurements of operational processes, and ways to incorporate AI-based decision-making into enterprise systems.

## 4. Professional Perspective: Engineering and Implementation

This project shows the implementation of business requirements via full stack development and cloud based application engineering.

### Business and Systems Analysis

- Translated the operational requirements into application modules and work flow.
- Structured the business rules for the sales pipeline managemnet and tasking coordination.
- Defined the systems responsibility for each employment role and management processes.
- Connected the operational data to the reporting and administration functions.

### Backend and API Engineering

- Developed RESTful API’s using Cloudflare Workers.
- Organized backend routes based on the business domain.
- Request validation, server side auth checks were written.
- App service was integrated with the relational db.
- Errors and session related stuff were handled.

### Database and Data Management

- Used Cloudflare D1 for the relational app database.
- Structured the data around the business and the relationships between the data.
- Implemented db schema migrations.
- Did API level validation on the business objects (and ownership).
- Organised the data for reporting and the application.

### Frontend and Application Development
- Created a responsive single-page application using Vanilla JavaScript ES modules.
- Included reusable interface patterns, application state, charting, and localization.
- Supported user interface in Vietnamese and English.
- Connected the application to backend via REST endpoints.

### Workflow Automation and Integrations:
- Implemented the business logic around workflows (sales, tasks, reporting, learn etc.).
- Included integration of the optional Gemini and Claude provider code paths.
- Implemented VAPID based Web Push support.
- Used Cloudflare worker’s schedule and storage bindings when available.


## 5. System Architecture

```text
                    User / Browser
                          |
                          v
              Progressive Web Application
                  Vanilla JavaScript SPA
                          |
                 HTTPS / RESTful API
                          |
                          v
                Cloudflare Worker Runtime
                          |
       +------------------+------------------+
       |                  |                  |
       v                  v                  v
   Cloudflare D1     Cloudflare KV      Cloudflare R2
   Relational DB     Cache / Config     File Storage
       |
       v
  Business Data and Operational Workflows

       Cloudflare Cron
             |
             v
     Scheduled Worker Jobs
```

The frontend talks to the back end via RESTful APIs. Cloudflare workers do the app logic, auth, validation etc.

The local dev wrapper makes the app handler work in the cloudflare worker environment and builds the static assets for workers assets.

### Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript ES Modules |
| UI and Visualization | Responsive UI, charts, localization |
| Backend Runtime | Cloudflare Workers |
| API | RESTful API |
| Database | Cloudflare D1 |
| Storage and Configuration | Cloudflare R2, KV |
| Security | Web Crypto API, PBKDF2 password hashing, session tokens, role-based authorization |
| PWA | Web App Manifest, Service Worker, Web Push / VAPID |
| AI Integration | Google Gemini API, Anthropic Claude API |
| Development | Node.js 20+, npm, Wrangler 4 |
| Testing | Node.js built-in test runner |

---

## 6. AI and External Integration Status

The application includes integration code paths for selected external services. Their actual availability depends on configuration and provider connectivity.

| Capability | Implementation Status |
|---|---|
| Google Gemini | Provider integration code available; requires API credentials. |
| Anthropic Claude | Provider integration code available; requires API credentials. |
| AI fallback | Mock/sample fallback available when live AI calls are unavailable. |
| Web Push | VAPID-based implementation; requires server configuration and browser permission. |
| Tender scanning | Mock/sample workflow; no live tender-data provider connected. |
| PBX / call-log synchronization | Mock workflow; no live PBX provider connected. |
| Zalo messaging | No external provider connected. |
| Transactional email | No external provider connected. |
| E-signature | No external provider connected. |
| Accounting systems | No external provider connected. |

AI-dependent screens should not be interpreted as evidence that all AI workflows are backed by live provider calls. Live functionality requires valid credentials and configuration.

---

## 7. Security, Quality Assurance and Limitations

### Security-Oriented Implementation

The app does the following for security:
- PBKDF2 based password hash.
- Crypto session token.
- D1 backed authentication rate limit.
- Server side authz in worker routes.
- API level input and link record check.
- Audit logging on some actions.
- Separate out demo vs prod init.

### Testing and Validation

As part of the project there is some automated Node.js regression testing and development checks.

This includes:
- Application logic and routing behavior.
- Database-related workflow (test doubles and mocked records).
- Javascript syntax checks.
- build and asset-generation processes.

# Known Limitations

This should be seen as an evolving Enterprise Application and NOT a fully independently certified production system.

Important Limitations are:
- The automated tests do not replace real world Cloudflare D1 integration testing.
- Full Authenticated E2E Regression Testing needs to happen.
- No Independent Pen Test has happened.
- Foreign Keys aren’t enforced in the DB for all the business rules.
- Using browser’s `localStorage` for sessions.
- App Shell (offline) caching but still needs a server for the data.
- Tender Scanning and PBX Syncing are mocks.
- Can take browser level screen shots but can’t stop OS level screen shots.

See [SECURITY_HARDENING.md](SECURITY_HARDENING.md) for more info.

---

## 8. Local Development

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
git clone https://github.com/viktorpham090703-sys/nexrall-netviet-sales-os.git
cd nexrall-netviet-sales-os
npm install
cp .dev.vars.example .dev.vars
```

Configure a unique local `DEMO_ACCOUNT_PASSWORD` in `.dev.vars` before provisioning demo accounts. Keep this file private and never commit it.

Start the development environment:

```bash
npm run dev
```

Open:

```text
http://localhost:8787
```

The local Worker uses local D1/KV/R2 state under `.wrangler/`. It does not connect to the production database unless remote bindings are explicitly configured.

### Development Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Build/sync assets and start the local Wrangler Worker. |
| `npm run build` | Copy application and PWA assets into `public/`. |
| `npm test` | Run automated Node.js regression tests. |
| `npm run check` | Run JavaScript syntax checks. |
| `npm run reset-db` | Remove the local D1 database for reinitialization. |
| `npm run clean` | Remove generated `public/` and `.wrangler/` directories. |

Refer to [LOCAL_DEV.md](LOCAL_DEV.md) for environment modes and additional development instructions.

---

## 9. Repository Structure

```text
src/             Frontend SPA: views, state, i18n, UI, charts, PWA
server/routes/   API handlers grouped by business domain
server/lib/      Authentication, database, validation, permissions, AI, push
local/           Worker entry point and local/build scripts
static/          PWA manifest, service worker, icons
styles/          Responsive design system
tests/           Node.js regression tests
.github/         Continuous-integration workflow
```

---

## 10. Project Significance

Enterprise Sales OS shows the interface between Business Management and IT.

It provides an example from an academic point of view on Business Process Analysis, Information Systems Design, Relational Data and Workflow.

It does show from a practical point of view how to take a set of business rules and turn them into functional software that works with the back end and the data and the roles.

The project is relevant to the following disciplines:
- Business Informatics
- Management Information Systems
- Business Analytics
- Enterprise Systems
- Business Process Management
- Software Engineering
- Intelligent Information Systems.
