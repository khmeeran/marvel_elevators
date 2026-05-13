# Future SaaS Scalability Architecture

This directory is reserved for the future expansion of the Marvel Elevators platform into a full-scale SaaS suite. The current website is built to be the frontend gateway for these future modules.

## Planned Modules

### 1. CRM (Customer Relationship Management)
- Lead management for new installations.
- Customer history and communication logs.
- Integration with the website's contact form.

### 2. AMC Dashboard (Annual Maintenance Contracts)
- Customer portal to view contract status.
- Automated renewal reminders.
- Digital document storage for contracts.

### 3. Ticket System (Maintenance Portal)
- Real-time service request filing.
- Status tracking for customers.
- Priority management for emergency support.

### 4. Engineer Management System
- Shift scheduling for technical teams.
- Mobile app integration for field engineers.
- GPS tracking and job assignment.

### 5. Quotation System
- Automated price generation based on elevator specs.
- PDF export for professional proposals.
- Approval workflow for sales managers.

### 6. Installation Tracking
- Project management for ongoing installations.
- Milestone tracking and customer updates.
- Site photo uploads and compliance checklists.

## Integration Strategy

The current Next.js architecture uses:
- **Modular Components:** All UI elements are reusable.
- **TypeScript:** Ensuring type safety for future data models.
- **App Router:** Scalable routing for complex sub-applications.

To integrate these modules in the future:
1. Create a `/dashboard` route group in `src/app`.
2. Implement shared authentication (e.g., NextAuth.js).
3. Connect to a centralized database (e.g., PostgreSQL/Prisma).
4. Utilize the existing design system for visual consistency.
