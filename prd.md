# Ride-Sharing Platform: Product Requirements Document (PRD)

**Project type:** Portfolio project (production-grade engineering, demo-only deployment)
**Reference market:** New York City, USA
**Document status:** Draft v1

> **How to read this document**
>
> - **Original Requirement:** Something you (the project owner) said directly.
> - **Simple Explanation:** A plain-language explanation added to help understanding.
> - **Additional Interpretation:** A suggestion that was NOT confirmed yet. Treat it as a proposal.
> - **TBD:** Not decided yet.

---

## 1. Project Overview

### 1.1 What is this project?

**Original Requirement:** Build an Uber-style ride-sharing platform. It is not a toy project. It must be built to production-grade standards.

**Simple Explanation:** A rider requests a ride, a nearby driver accepts it, and the rider tracks the driver live on a map until the trip ends. Production-grade means the project must handle safety, identity checks, correct fares, and reliability, not just the happy path.

### 1.2 Why this project?

- To build a strong portfolio project with real engineering problems (real-time systems, pricing, safety, ML).
- To show clear, measurable improvement of AI/ML features over simple baseline versions.

### 1.3 Target Market

**Original Requirement:** The project is not Bangladesh-specific. ML models will use foreign data because Bangladeshi data is hard to find. The target country should have standard, relatively lenient laws because this is a portfolio project.

**Additional Interpretation:** Use **New York City** as the reference market. Reason: public NYC Taxi (TLC) trip data exists, and NYC has real tolls, bridges, and airport fees. (Agreed in conversation.)

---

## 2. Goals and Non-Goals

### 2.1 Goals

1. Build a working core ride system (request, match, track, complete, pay).
2. Add production-grade safety, driver verification, and fare calculation.
3. Add ML and LLM features **only where they beat a simple baseline**.
4. Deploy a live demo with clean documentation.

### 2.2 Non-Goals (out of scope for now)

- Pooled/shared rides and scheduled rides
- Multiple vehicle types and driver incentives
- Multiple cities
- Native mobile apps (start with a mobile-friendly web app, called a PWA)
- Real customer data, real IDs, or real payments

> **IMPORTANT:** Never use real people's IDs, licenses, or photos. All data is fake or sandbox data. The README must say this is a demo and a real launch would need licensing and data-privacy compliance.

---

## 3. User Roles and Permissions

| Role   | Description               | Main Permissions                                                                       |
| ------ | ------------------------- | -------------------------------------------------------------------------------------- |
| Rider  | Person who requests rides | Register/login, request and cancel rides, track driver, pay, rate, use SOS, share trip |
| Driver | Person who gives rides    | Register, upload documents, go online/offline, accept/reject rides, see earnings       |
| Admin  | Platform operator         | Approve/suspend drivers, monitor rides, handle complaints, view dashboard              |

**Rule:** Roles do not share permissions. A rider cannot open driver or admin pages.

---

## 4. Features

Priority levels: **MANDATORY** (P0 and P1), **RECOMMENDED** (P2).

### 4.1 P0: Core Ride System (MANDATORY)

| ID   | Feature                | Description                                                                    |
| ---- | ---------------------- | ------------------------------------------------------------------------------ |
| F-01 | Authentication         | OTP login with separate rider and driver roles                                 |
| F-02 | Fare estimate          | Rider picks pickup and drop on a map and sees an estimated fare before booking |
| F-03 | Ride request           | Rider requests a ride; rider can cancel                                        |
| F-04 | Matching               | System offers the ride to a driver; driver accepts or rejects                  |
| F-05 | Live tracking          | Driver location updates in real time over WebSockets                           |
| F-06 | Ride lifecycle         | Ride moves through defined states (see Section 5)                              |
| F-07 | Final fare and payment | Final fare is calculated at trip end; payment uses Stripe test mode            |
| F-08 | Ratings and history    | Rider and driver can rate each other; ride history is stored                   |

**What is a WebSocket?** A WebSocket keeps a connection open between the app and the server, so the server can push updates (like driver location) instantly without the app asking again and again.

### 4.2 P1: Production-Grade Features (MANDATORY)

#### Rider Safety

| ID   | Feature               | Behavior                                                                                      |
| ---- | --------------------- | --------------------------------------------------------------------------------------------- |
| S-01 | SOS button            | Sends an alert with live location to the rider's emergency contact and to the admin dashboard |
| S-02 | Trip sharing          | Rider can share a live trip link with someone                                                 |
| S-03 | Ride PIN              | Rider gives a PIN to the driver to start the ride, so riders do not enter the wrong car       |
| S-04 | Route deviation alert | Alert if the car leaves the expected route or stops for too long                              |
| S-05 | Number masking        | Rider and driver real phone numbers are hidden from each other                                |

#### Driver Verification (KYC)

**What is KYC?** KYC means "Know Your Customer". It is the process of checking that a person is who they say they are.

| ID   | Feature               | Behavior                                                           |
| ---- | --------------------- | ------------------------------------------------------------------ |
| K-01 | ID and license check  | Driver uploads government ID and driving license                   |
| K-02 | Selfie liveness check | Driver takes a live selfie to prove the person is real and present |
| K-03 | Vehicle documents     | Vehicle papers, insurance, and fitness documents are uploaded      |
| K-04 | Background check      | Run through a third-party service interface                        |
| K-05 | Document expiry       | Driver is automatically suspended when a document expires          |

**Additional Interpretation:** Use **sandbox/mock** verification providers (for example Stripe Identity or Persona sandbox, Checkr sandbox) or build a mock interface with fake responses. Admin approval is required before a driver can go online.

#### Fare Calculation

| ID   | Feature                  | Behavior                                                                                                                     |
| ---- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| P-01 | Base fare formula        | Base fare + per-km + per-minute, with a minimum fare                                                                         |
| P-02 | Toll/bridge/airport fees | Detected using **geofences** (map boundaries). If the route crosses a toll zone or touches an airport area, the fee is added |
| P-03 | Cancellation fee and tax | Applied by defined rules                                                                                                     |
| P-04 | Estimate vs final        | Estimated fare shown before the trip; final fare calculated after                                                            |

#### Matching

| ID   | Feature          | Behavior                                                                                               |
| ---- | ---------------- | ------------------------------------------------------------------------------------------------------ |
| M-01 | Batch matching   | Collect requests for a short time window and find the best rider-driver pairs together, not one by one |
| M-02 | Auto re-dispatch | If a driver does not accept, offer the ride to the next driver                                         |

#### Admin Panel

| ID   | Feature         | Behavior                                |
| ---- | --------------- | --------------------------------------- |
| A-01 | Driver approval | Approve, reject, or suspend drivers     |
| A-02 | Ride monitoring | See active and past rides               |
| A-03 | Complaints      | View and manage rider/driver complaints |
| A-04 | Dashboard       | Basic charts and filters                |

#### Reliability and Engineering

- **Idempotent payments:** Sending the same payment request twice must not charge the customer twice.
- Rate limiting on public endpoints
- Structured logging and monitoring
- Load testing
- Docker-based deployment

### 4.3 P2: AI Features (RECOMMENDED)

**Original Requirement:** Start with normal (non-AI) features first, then replace them with ML/LLM versions. Add AI/LLM models and the user's own ML model.

**Additional Interpretation (scope trimmed after discussion, pending your confirmation):** Only keep AI where a baseline comparison is possible.

| ID    | Feature                              | Baseline (v1)            | AI version                | Keep or drop?                                             |
| ----- | ------------------------------------ | ------------------------ | ------------------------- | --------------------------------------------------------- |
| AI-01 | ETA prediction                       | Distance ÷ average speed | ML regression model       | **KEEP** (main ML project)                                |
| AI-02 | Demand forecasting and surge pricing | Fixed rate per km        | ML demand model           | **KEEP** (second, smaller model)                          |
| AI-03 | Natural-language booking             | Map and form             | LLM with function calling | **KEEP** (small, good demo)                               |
| AI-04 | Support chatbot                      | FAQ page                 | LLM chatbot               | OPTIONAL                                                  |
| AI-05 | ML matching score                    | Batch matching           | ML scoring                | **DROP** (no training data; batch optimization is enough) |
| AI-06 | ML fraud detection                   | Simple rules             | ML anomaly detection      | **DROP** (no labeled fraud data)                          |
| AI-07 | LLM admin summaries                  | Charts and filters       | LLM summary               | **DROP**                                                  |

> **Rule:** Add an ML model only if you can show a measurable improvement over its baseline. Show this comparison in the README.

---

## 5. Ride Lifecycle

**Additional Interpretation:** These states and transitions are a proposal and are not yet confirmed.

| Current Status     | Trigger                          | Next Status |
| ------------------ | -------------------------------- | ----------- |
| REQUESTED          | Driver accepts                   | MATCHED     |
| REQUESTED          | Rider cancels or no driver found | CANCELLED   |
| MATCHED            | Driver starts moving to pickup   | ARRIVING    |
| MATCHED / ARRIVING | Rider or driver cancels          | CANCELLED   |
| ARRIVING           | Rider PIN verified               | ONGOING     |
| ONGOING            | Driver ends trip                 | COMPLETED   |

### Main Booking Journey

1. Rider logs in.
2. Rider chooses pickup and drop.
3. System shows estimated fare.
4. Rider requests the ride.
5. System finds a driver (batch matching).
6. Driver accepts.
7. Rider tracks the driver live.
8. Driver arrives; rider gives PIN.
9. Trip starts and ends.
10. Final fare is calculated and payment is made.
11. Rider and driver rate each other.

### SOS Flow

1. Rider presses SOS during a trip.
2. System sends a live-location alert to the emergency contact and the admin dashboard.
3. Admin sees the active alert and can follow up.
4. Alert is stored in the ride record.

**Failure case:** If the alert cannot be sent, the app must show a clear message telling the rider to call local emergency services directly (TBD: exact behavior).

---

## 6. Technical Requirements

### 6.1 Technology Stack

**Original Requirement:** The developer has worked with HTML, CSS, JavaScript, React.js, Node.js, Express, MongoDB, Prisma, PostgreSQL, Next.js, Docker, and WebSockets.

**Additional Interpretation:** Proposed use for this project:

| Category         | Technology                          | Purpose                                           |
| ---------------- | ----------------------------------- | ------------------------------------------------- |
| Frontend         | Next.js (PWA)                       | Rider, driver, and admin web apps                 |
| Backend          | Node.js + Express                   | Main API (a single monolith, no microservices)    |
| Database         | PostgreSQL + Prisma                 | Rides, users, payments (needs strong consistency) |
| Real-time        | WebSockets                          | Live location and ride updates                    |
| ML Service       | Python + FastAPI                    | Serves ETA and demand models                      |
| Containers       | Docker                              | Same environment for development and deployment   |
| Maps and routing | OpenStreetMap with OSRM or Valhalla | Routing and distance (free)                       |
| Payments         | Stripe (test mode)                  | Demo payments                                     |

MongoDB: **TBD** (Postgres is enough for the main data; decide if there is a clear need).

### 6.2 Data for ML

- **Training data:** NYC Taxi (TLC) public trip data (pickup/drop areas, fares, tolls, airport fees).
- **Simulator:** Build a simulator that creates fake riders and drivers to produce system data for testing and demos.

### 6.3 Architecture Rule

- **RESTRICTION:** Do not use microservices or Kubernetes. Use one Node monolith plus one Python ML service.

---

## 7. Non-Functional Requirements

| Area          | Requirement                                                                          |
| ------------- | ------------------------------------------------------------------------------------ |
| Security      | OTP auth, role checks on every route, number masking, safe file upload for documents |
| Privacy       | Fake data only; no real personal information                                         |
| Reliability   | Idempotent payments, retry-safe dispatch                                             |
| Performance   | Real-time updates must feel instant (target number: TBD)                             |
| Observability | Structured logs and monitoring                                                       |
| Protection    | Rate limiting                                                                        |
| Testing       | Load tests                                                                           |
| Deployment    | Docker                                                                               |

---

## 8. Roadmap (Order of Work)

1. **Phase 1:** Core ride system (P0).
2. **Phase 2:** Simulator for fake data.
3. **Phase 3:** Production features (P1): safety, KYC mock, fare engine, admin panel.
4. **Phase 4:** ETA model, then demand model.
5. **Phase 5:** LLM booking (and chatbot if time allows).
6. **Phase 6:** README, demo, and baseline-vs-AI comparison.

**Timeline and deadlines:** TBD.

---

## 9. Acceptance Criteria

- A rider can complete a full trip from request to payment and rating.
- Live tracking updates without page refresh.
- A new driver cannot go online before admin approval.
- A toll or airport zone changes the fare as expected.
- SOS creates a visible alert for the admin.
- Duplicate payment requests do not double-charge.
- ETA model beats the distance-÷-speed baseline on test data (error numbers shown in README).
- README clearly states that this is a demo using fake data.

---

## 10. Deliverables

- [ ] Source code repository
- [ ] Live demo (rider, driver, admin)
- [ ] README with architecture and setup
- [ ] ML notebooks and baseline-vs-model comparison
- [ ] Simulator
- [ ] Short demo video (OPTIONAL)

---

## 11. Open Questions and Clarifications

| ID   | Type                    | Related Section | Unclear Point                                              | Question                                                                                               | Why It Matters                          |
| ---- | ----------------------- | --------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| Q-01 | AMBIGUOUS               | 4.3             | Trimmed AI scope was proposed but not explicitly confirmed | Do you accept keeping only ETA, demand, and LLM booking?                                               | Decides how much ML work is planned     |
| Q-02 | TECHNICAL CLARIFICATION | 5               | Ride states are a proposal                                 | Are these states and transitions correct?                                                              | The whole backend logic depends on them |
| Q-03 | MISSING INFORMATION     | 4.2 (S-01)      | Who receives SOS and what happens next                     | Should SOS only notify the emergency contact and admin, or also trigger a mock emergency-service call? | Defines the safety design               |
| Q-04 | MISSING INFORMATION     | 4.2 (P-01)      | Fare formula values                                        | Use real NYC rates as reference or simple custom values?                                               | Needed for fare engine and tests        |
| Q-05 | TECHNICAL CLARIFICATION | 6.1             | Database                                                   | Is MongoDB needed at all?                                                                              | Avoids unnecessary complexity           |
| Q-06 | MISSING INFORMATION     | 4.1 (F-01)      | OTP delivery                                               | Use a real SMS provider, test provider, or fake OTP for the demo?                                      | Affects auth setup and cost             |
| Q-07 | MISSING INFORMATION     | 8               | Timeline                                                   | What is your target completion date and weekly time?                                                   | Needed to size the phases               |
| Q-08 | TECHNICAL CLARIFICATION | 4.3 (AI-03)     | LLM provider                                               | Which LLM API will be used for booking?                                                                | Affects cost and implementation         |
| Q-09 | AMBIGUOUS               | 4.2 (K-04)      | Background check                                           | Is a mock interface acceptable, or is a sandbox integration required?                                  | Changes effort                          |
