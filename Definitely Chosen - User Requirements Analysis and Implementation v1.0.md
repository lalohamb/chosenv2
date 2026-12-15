# Definitely Chosen — User Requirements Analysis and Implementation v1.0

## 1. Role and objective

Act as a senior Next.js software architect, business analyst, full-stack developer, database architect, enterprise UI/UX designer, cybersecurity specialist, and SEO/GEO specialist.

Evaluate and enhance the existing Definitely Chosen website:

https://definitely-chosen.com/

The objective is to establish a fully functional, production-ready ministry, e-commerce, event management, and digital engagement platform.

This initiative is an enhancement of the existing application, not an authorization to replace or rebuild it.

Preserve existing branding, working functionality, database records, integrations, and architectural components unless a documented technical deficiency requires modification.

## 2. Mandatory application assessment

Before implementing any requirements:

1. Analyze the entire existing application codebase.
2. Review existing software governance documentation, if present.
3. Identify the application's current architecture and technology stack.
4. Identify existing public and administrative pages.
5. Examine database schemas, relationships, migrations, and security policies.
6. Identify existing authentication and authorization mechanisms.
7. Review existing third-party integrations.
8. Identify implemented, partially implemented, missing, and malfunctioning functionality.
9. Identify reusable components and services.
10. Identify technical debt, security vulnerabilities, and deployment risks.
11. Evaluate mobile responsiveness and accessibility.
12. Evaluate existing SEO and GEO implementation.
13. Determine whether existing functionality satisfies the requirements defined below.

Do not assume a feature is operational merely because a page, component, database table, or API endpoint exists.

Verify its complete end-to-end functionality.

## 3. Business objectives

The application shall support the following operational divisions:

- Ministry and spiritual engagement.
- E-commerce and merchandise sales.
- Personalized greeting cards.
- Event and conference management.
- Speaking engagements.
- Digital business cards and networking.
- Books and publications.
- Social media and multimedia engagement.
- Centralized business administration.

The application should provide a unified customer experience while maintaining appropriate operational and financial separation between business functions.

The legal relationship between Definitely Chosen LLC and any nonprofit ministry must be confirmed before implementing entity-specific financial transactions or donation processing.

## 4. Branding and user experience

**REQ-001 — Brand identity**

Maintain and enhance the Definitely Chosen brand.

The proposed visual identity shall incorporate:

- Royal purple.
- Burnt orange.
- Lilac.
- Peacock-inspired colors.
- Royalty-inspired design elements.
- Optional gold and ivory accents.

The website should communicate spiritual empowerment, restoration, prayer, encouragement, elegance, and professionalism.

Preserve the existing approved logo and branding assets.

**REQ-002 — Responsive design**

The application shall support:

- Desktop computers.
- Tablets.
- Mobile phones.
- Touchscreen devices.
- Mobile QR-code access.

**REQ-003 — Navigation**

Provide intuitive navigation to all major business and ministry functions.

Avoid overcrowding the primary navigation. Utilize logical dropdown menus and grouped navigation where appropriate.

## 5. Public website requirements

**REQ-004 — Homepage**

The homepage shall provide:

- Ministry and business introduction.
- Prominent hero section.
- Mission and vision.
- Featured products.
- Upcoming events.
- Speaking engagement information.
- Prayer request access.
- Featured books.
- Testimonials.
- Social media links.
- Calls to action.

**REQ-005 — About page**

Provide:

- Founder biography.
- Organizational history.
- Mission statement.
- Vision statement.
- Ministry objectives.
- Professional and ministry photographs.
- Contact and engagement opportunities.

**REQ-006 — Contact page**

Provide:

- General contact form.
- Business email address.
- Telephone number.
- Social media links.
- Inquiry categorization.
- Automated submission confirmation.
- Administrative inquiry management.

Contact information must be configurable through the administrative dashboard.

## 6. E-commerce requirements

**REQ-007 — Online storefront**

Establish or enhance an integrated e-commerce storefront supporting the following preliminary product categories:

- Prayer shawls.
- Shirts.
- Leggings.
- Jackets.
- Ties.
- Lipstick.
- Oils.
- Towels.
- Books.
- Prayer CDs.
- Greeting cards.
- Additional ministry merchandise.

All product categories must be configurable rather than hardcoded.

**REQ-008 — Product management**

Authorized administrators shall be able to:

- Create, modify, archive, and publish products.
- Manage product categories.
- Upload multiple product images.
- Manage product descriptions.
- Establish pricing.
- Manage product variants.
- Manage colors and sizes.
- Track inventory.
- Establish promotional pricing.
- Configure featured products.
- Configure external purchase links.
- Manage product availability.

**REQ-009 — Shopping cart**

Customers shall be able to:

- Add products to their shopping cart.
- Modify quantities.
- Remove products.
- Review pricing.
- Apply valid promotional codes.
- Review shipping charges.
- Review applicable taxes.
- Proceed to checkout.

**REQ-010 — Checkout and payment processing**

Support secure payment processing through the existing payment provider or Stripe if no suitable provider exists.

Provide:

- Secure checkout.
- Order confirmation.
- Payment confirmation.
- Shipping information collection.
- Billing information collection.
- Transaction status tracking.
- Refund management.
- Failed payment handling.
- Payment webhook verification.
- Duplicate transaction prevention.

Do not store raw payment card information.

**REQ-011 — Order management**

Provide administrative functionality for:

- Reviewing orders.
- Processing orders.
- Updating fulfillment status.
- Managing shipment tracking.
- Processing cancellations.
- Processing refunds.
- Communicating with customers.
- Exporting order records.
- Reviewing sales performance.

## 7. Personalized greeting card requirements

**REQ-012 — Greeting card module**

Establish a dedicated greeting card business module.

Support configurable categories including:

- Youth encouragement.
- Care packages.
- Military personnel and families.
- Essential workers.
- Workplace encouragement.
- Prayer and spiritual encouragement.
- Custom occasions.
- Personalized messages.

**REQ-013 — Customer questionnaire**

Provide a configurable questionnaire to collect greeting card personalization requirements.

Potential questionnaire fields include:

- Recipient name.
- Recipient age group.
- Occasion.
- Relationship to recipient.
- Purpose of the greeting card.
- Preferred message.
- Preferred scripture.
- Preferred colors.
- Preferred artwork.
- Special instructions.
- Requested delivery date.
- Physical or digital delivery preference.

Administrators shall be able to create, modify, activate, and deactivate questionnaire fields without modifying source code.

**REQ-014 — Greeting card fulfillment**

Support the following proposed workflow:

1. Customer selects a greeting card category.
2. Customer selects a card or design template.
3. Customer completes the customization questionnaire.
4. Customer reviews submitted information.
5. Customer submits an order.
6. Customer completes payment when applicable.
7. Administrator reviews the customization requirements.
8. Greeting card is prepared.
9. Customer approval is obtained when required.
10. Greeting card is fulfilled and delivered.

Support physical and digital fulfillment only after the business owner confirms the intended fulfillment model.

**REQ-015 — Greeting card administration**

Provide functionality for:

- Greeting card template management.
- Questionnaire management.
- Customization request management.
- Customer approval tracking.
- Order status management.
- Pricing configuration.
- Fulfillment tracking.
- Digital file management.

Customer-facing design editors and AI-generated greeting card messages shall be treated as optional future enhancements unless explicitly approved.

## 8. Event and calendar requirements

**REQ-016 — Centralized event management**

Establish a custom event management and calendar module that serves as the authoritative source for website events.

The administrative calendar, public calendar, upcoming events section, event registration system, and Google Calendar integration shall operate as interconnected components of the same event management system.

Do not create independent event databases for each component.

**REQ-017 — Administrative calendar**

Authorized administrators shall be able to:

- Create events.
- Modify events.
- Cancel events.
- Publish and unpublish events.
- Establish recurring events.
- Assign event categories.
- Manage event locations.
- Upload event images.
- Establish registration requirements.
- Establish registration deadlines.
- Manage attendance capacity.
- Configure event pricing.
- View monthly, weekly, daily, and list-based calendar displays.

**REQ-018 — Google Calendar integration**

Integrate the custom event calendar with Google Calendar.

Evaluate the existing application for any Google Calendar integration before implementing a new integration.

Support, subject to approved synchronization rules:

- Google Calendar authorization.
- Exporting website events to Google Calendar.
- Importing authorized Google Calendar events.
- Synchronizing event updates.
- Synchronizing event cancellations.
- Preventing duplicate events.
- Tracking synchronization status.
- Managing synchronization failures.
- Recording synchronization activity.

Use secure OAuth authorization and appropriate minimum-access permissions.

Establish explicit conflict-resolution rules before enabling bidirectional synchronization.

Private administrative events must not automatically become public website events.

**REQ-019 — Upcoming events**

The upcoming events component shall dynamically retrieve published future events from the centralized event management system.

Support:

- Event images.
- Event titles.
- Event dates and times.
- Event locations.
- Event descriptions.
- Registration buttons.
- Event detail links.
- Chronological ordering.
- Featured events.
- Event cancellation indicators.

Past events shall automatically be excluded from upcoming event displays.

**REQ-020 — Event detail pages**

Each event shall support:

- Event title.
- Event description.
- Promotional image.
- Event category.
- Start and end dates.
- Start and end times.
- Time zone.
- Physical or virtual location.
- Speaker information.
- Registration deadline.
- Attendance capacity.
- Event pricing.
- Registration availability.
- Additional event instructions.

**REQ-021 — Event registration**

Support:

- Free event registration.
- Paid event registration.
- Individual registration.
- Configurable registration questionnaires.
- Registration confirmation emails.
- Attendance capacity enforcement.
- Registration deadline enforcement.
- Attendee records.
- Registration cancellation.
- Payment status tracking.
- Administrative attendee management.
- Attendee list exports.

The business owner must confirm whether paid events are required for the initial release.

**REQ-022 — Conferences and special events**

Support ministry conferences, book signings, workshops, prayer gatherings, speaking engagements, and future special events, including planned 2027 initiatives.

Events shall be administratively configurable without requiring source code changes.

## 9. Prayer ministry requirements

**REQ-023 — Prayer ministry page**

Provide a dedicated prayer ministry section containing:

- Prayer ministry information.
- Spiritual encouragement.
- Prayer resources.
- Altar ministry information.
- Prayer request submission.
- Prayer recordings.
- Related ministry merchandise.
- Approved testimonies.

**REQ-024 — Prayer request submission**

Allow visitors to submit prayer requests.

Collect only necessary information, potentially including:

- Name.
- Email address.
- Prayer request category.
- Prayer request description.
- Confidentiality preference.
- Permission to contact.
- Permission to publish.

Allow anonymous submissions where approved.

**REQ-025 — Prayer request administration**

Authorized ministry personnel shall be able to:

- Review prayer requests.
- Categorize requests.
- Assign requests.
- Update request status.
- Record follow-up activities.
- Manage confidential requests.
- Archive completed requests.

Sensitive prayer information shall be accessible only to authorized personnel.

**REQ-026 — Prayer wall**

If approved, provide a public prayer wall containing explicitly authorized and administratively approved prayer requests.

Never automatically publish confidential prayer requests.

**REQ-027 — Prayer resources**

Provide administratively managed prayer resources, including:

- Written prayers.
- Scripture references.
- Audio recordings.
- Video recordings.
- Prayer CDs.
- Prayer shawls.
- Related ministry publications.

## 10. Speaking engagement requirements

**REQ-028 — Speaking engagement page**

Provide a professional speaking engagement page containing:

- Speaker biography.
- Speaking topics.
- Ministry experience.
- Photographs.
- Video presentations.
- Testimonials.
- Speaking engagement request form.

**REQ-029 — Speaking engagement request form**

Collect configurable information including:

- Organization name.
- Contact person.
- Email address.
- Telephone number.
- Event name.
- Event date.
- Event location.
- Event type.
- Expected attendance.
- Requested speaking topic.
- Proposed honorarium or budget.
- Additional requirements.

**REQ-030 — Speaking engagement administration**

Provide administrative functionality to:

- Review submitted inquiries.
- Communicate with requesting organizations.
- Review scheduling availability.
- Approve or decline requests.
- Record engagement details.
- Track engagement status.
- Add confirmed engagements to the centralized administrative calendar.

Confirmed speaking engagements shall not automatically be published publicly without administrative approval.

## 11. Digital business card requirements

**REQ-031 — Digital business card**

Provide a mobile-optimized digital business card accessible through a dedicated website URL.

The digital business card shall support:

- Name and professional title.
- Profile photograph.
- Business and ministry information.
- Telephone number.
- Email address.
- Website link.
- Social media links.
- Speaking engagement link.
- Prayer request link.
- Online store link.
- Share functionality.
- Downloadable contact information in VCF format.

**REQ-032 — QR-code functionality**

Generate a functional QR code directing users to the digital business card.

Administrators shall be able to download the QR code for use on:

- Printed business cards.
- Promotional materials.
- Event materials.
- Merchandise packaging.
- Conference presentations.

**REQ-033 — External digital card integrations**

Evaluate support for:

- Dot Card.
- Apple Wallet.
- Google Wallet.

Determine whether the existing external digital business card service should be integrated, retained, or replaced with native website functionality.

Do not establish paid external integrations without approval.

## 12. Books and Amazon requirements

**REQ-034 — Books and publications**

Provide a dedicated books and publications section supporting:

- Book cover images.
- Book titles.
- Author information.
- Book descriptions.
- Publication dates.
- Pricing.
- Purchase options.
- Featured publications.
- Book-signing events.

**REQ-035 — Amazon integration**

Support configurable external Amazon purchase links.

Determine whether the intended Amazon relationship involves:

- Amazon KDP.
- Amazon affiliate marketing.
- Amazon marketplace sales.
- External book purchase links.
- Another commercial arrangement.

Do not implement automated Amazon integrations until the business relationship and available API access are confirmed.

## 13. Testimonials and media requirements

**REQ-036 — Testimonials**

Provide functionality for collecting, reviewing, approving, and publishing:

- Ministry testimonies.
- Answered-prayer testimonies.
- Customer testimonials.
- Event testimonials.
- Speaking engagement testimonials.

Require explicit publication consent and administrative approval.

**REQ-037 — Media gallery**

Provide a multimedia gallery supporting:

- Photographs.
- Event photographs.
- Ministry photographs.
- Videos.
- Audio recordings.
- Promotional materials.
- Speaking engagement recordings.

Administrators shall be able to manage media content without modifying source code.

**REQ-038 — Social media integration**

Support configurable integration with:

- Facebook.
- Instagram.
- YouTube.

Provide social media profile links, supported content embeds, sharing functionality, and administratively managed social media settings.

## 14. Partnership requirements

**REQ-039 — Partnerships**

Provide functionality for presenting approved ministry and commercial partnerships.

Support:

- Partner profiles.
- Partner logos.
- Partner descriptions.
- External website links.
- Partnership inquiries.
- Administrative approval.
- Partnership status management.

Do not publish or represent unconfirmed partnerships as established business relationships.

## 15. Customer account requirements

**REQ-040 — Customer accounts**

Evaluate whether customer accounts are required for the existing business workflows.

Where implemented, customers shall be able to:

- Register and authenticate.
- Manage profile information.
- Review order history.
- Review greeting card orders.
- Review event registrations.
- Manage communication preferences.
- Update account information.
- Reset passwords.

Provide guest checkout where appropriate.

Do not require customer registration for general website access or prayer request submissions unless specifically approved.

## 16. Administrative dashboard requirements

**REQ-041 — Centralized administration**

Establish or enhance a centralized administrative dashboard supporting:

- Website content management.
- Product management.
- Inventory management.
- Customer management.
- Order management.
- Greeting card management.
- Questionnaire management.
- Event management.
- Administrative calendar.
- Event registration management.
- Google Calendar synchronization.
- Prayer request management.
- Speaking engagement management.
- Testimonial management.
- Media management.
- Book management.
- Partnership management.
- Digital business card management.
- Social media settings.
- Financial reporting.
- User and permission management.
- System settings.
- Audit logs.

**REQ-042 — Dashboard reporting**

Provide operational metrics based on actual application data, including:

- Total orders.
- Sales revenue.
- Pending orders.
- Greeting card orders.
- Upcoming events.
- Event registrations.
- Pending speaking inquiries.
- Prayer request counts.
- Inventory alerts.
- Website engagement metrics where available.

Do not use fabricated or hardcoded production dashboard statistics.

**REQ-043 — Role-based access control**

Evaluate and implement appropriate roles, potentially including:

- Super administrator.
- Business administrator.
- Store manager.
- Event coordinator.
- Ministry administrator.
- Content manager.
- Customer.

Enforce permissions at both the application and database levels.

Ministry personnel shall not automatically receive access to commercial financial information, and commercial personnel shall not automatically receive access to confidential prayer requests.

## 17. Communication requirements

**REQ-044 — Automated communications**

Support appropriate automated notifications for:

- Customer registration.
- Order confirmation.
- Payment confirmation.
- Shipping updates.
- Greeting card order updates.
- Event registration confirmation.
- Event reminders.
- Event cancellations.
- Speaking engagement submissions.
- Speaking engagement confirmations.
- Prayer request acknowledgments.
- General contact submissions.

Provide configurable email templates and administrative notification settings.

Do not include confidential prayer request details in unsecured notifications.

## 18. Technical requirements

**REQ-045 — Application architecture**

Preserve the existing application technology stack where technically appropriate.

If equivalent functionality does not already exist, evaluate the following technologies:

| Component | Preferred technology |
|---|---|
| Application | Next.js App Router |
| Language | TypeScript |
| Frontend | React |
| Styling | Tailwind CSS |
| UI components | shadcn/ui |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Storage | Supabase Storage |
| Payments | Stripe |
| Calendar | FullCalendar or equivalent |
| Calendar integration | Google Calendar API |
| Email | Existing provider, Resend, or SMTP |
| Validation | Zod |
| Forms | React Hook Form |
| Automation | n8n, where justified |
| Deployment | Existing hosting environment |

Do not introduce unnecessary dependencies or replace functioning services without documented justification.

**REQ-046 — Database architecture**

Review the existing database before creating new tables.

Determine whether existing structures support:

- Users and profiles.
- Roles and permissions.
- Products and categories.
- Product variants.
- Inventory.
- Orders and order items.
- Greeting card templates.
- Questionnaires.
- Greeting card orders.
- Events.
- Event registrations.
- Calendar synchronization.
- Prayer requests.
- Speaking engagement requests.
- Testimonials.
- Media assets.
- Books.
- Partners.
- Digital business cards.
- Notifications.
- Site settings.
- Audit logs.

Reuse existing tables where appropriate.

All schema modifications must be implemented through version-controlled database migrations.

## 19. Security and privacy requirements

**REQ-047 — Application security**

Implement or verify:

- Secure authentication.
- Role-based authorization.
- Database row-level security where supported.
- Server-side input validation.
- Rate limiting.
- Bot protection.
- Secure API endpoints.
- Secure session management.
- Protection against common OWASP vulnerabilities.
- Secure environment variable management.
- Payment webhook verification.
- Audit logging.
- Dependency vulnerability monitoring.

**REQ-048 — Privacy**

Protect customer, payment, ministry, and confidential prayer information.

Implement appropriate:

- Data access restrictions.
- Publication consent controls.
- Data retention policies.
- Data deletion procedures.
- Privacy notices.
- Administrative activity tracking.

Never expose privileged credentials or service-role keys to client-side application code.

**REQ-049 — Financial separation**

Determine the legal entity responsible for each commercial or ministry transaction.

Do not combine nonprofit donations and commercial merchandise revenue without explicit authorization and appropriate accounting controls.

Donation functionality shall remain deferred until nonprofit status and payment arrangements are confirmed.

## 20. SEO and GEO requirements

**REQ-050 — Search engine optimization**

Evaluate and implement:

- Page-specific metadata.
- Canonical URLs.
- XML sitemap.
- Robots.txt.
- Open Graph metadata.
- Social sharing metadata.
- Image alternative text.
- Semantic HTML.
- Internal linking.
- Structured data.
- Search-friendly URLs.
- Appropriate indexing controls.

**REQ-051 — Generative engine optimization**

Ensure public content is structured for discoverability through AI-powered search and answer engines.

Provide accurate, authoritative, clearly organized information regarding:

- Definitely Chosen.
- Ministry services.
- Speaking engagements.
- Events.
- Books.
- Products.
- Prayer resources.
- Organizational identity.

Use appropriate Organization, Person, Product, Event, Book, and other applicable structured data where supported by verified content.

Confidential content, customer accounts, and administrative pages must not be indexed.

## 21. Nonfunctional requirements

**REQ-052 — Performance**

Evaluate and optimize:

- Core Web Vitals.
- Page loading performance.
- Image delivery.
- Database query performance.
- JavaScript bundle sizes.
- Server response times.
- Caching strategies.

**REQ-053 — Accessibility**

Target WCAG 2.2 AA accessibility standards.

Verify keyboard navigation, color contrast, accessible forms, descriptive labels, focus indicators, and screen reader compatibility.

**REQ-054 — Reliability**

Provide:

- Error handling.
- Application logging.
- Database backup procedures.
- Recovery procedures.
- Deployment rollback procedures.
- Integration failure handling.
- Health monitoring.

## 22. Requirements traceability matrix

Create a requirements traceability matrix containing every requirement identified in this prompt.

For each requirement, document:

| Field | Description |
|---|---|
| Requirement ID | Unique requirement identifier |
| Requirement description | Expected functionality |
| Source classification | User requirement, proposed requirement, or clarification required |
| Current status | Implemented, partial, missing, defective, deferred, or unknown |
| Existing files | Relevant source code locations |
| Database dependencies | Existing or required database objects |
| Integration dependencies | External service requirements |
| Deficiency | Identified implementation gap |
| Proposed solution | Recommended remediation |
| Priority | Critical, high, medium, or low |
| Acceptance criteria | Conditions required for approval |
| Verification evidence | Test results or other evidence |
| Approval status | Pending, approved, rejected, or deferred |

Do not classify requirements as implemented without supporting verification evidence.

## 23. Implementation priorities

Organize the proposed implementation into the following phases.

### Phase 0 — Discovery and governance

- Analyze existing application.
- Review governance documentation.
- Establish application baseline.
- Complete requirements traceability matrix.
- Identify deficiencies.
- Establish implementation dependencies.
- Identify business decisions requiring approval.

### Phase 1 — Website foundation

- Resolve existing defects.
- Enhance navigation.
- Implement approved branding.
- Establish administrative controls.
- Address authentication and security deficiencies.
- Complete foundational database requirements.

### Phase 2 — Commerce

- Product catalog.
- Inventory management.
- Shopping cart.
- Checkout.
- Payment processing.
- Order management.

### Phase 3 — Events and calendar

- Centralized event management.
- Administrative calendar.
- Public calendar.
- Upcoming events.
- Google Calendar integration.
- Event registration.

### Phase 4 — Ministry operations

- Prayer ministry.
- Prayer requests.
- Speaking engagements.
- Testimonials.
- Ministry resources.

### Phase 5 — Greeting card business

- Greeting card catalog.
- Configurable questionnaires.
- Personalization workflow.
- Greeting card order management.
- Fulfillment management.

### Phase 6 — Digital engagement

- Digital business card.
- QR-code functionality.
- Books and publications.
- Amazon purchase links.
- Social media.
- Media gallery.
- Partnerships.

### Phase 7 — Production readiness

- Functional testing.
- Security testing.
- Accessibility testing.
- Performance testing.
- SEO/GEO verification.
- Database migration verification.
- Deployment readiness.
- Administrative documentation.
- User acceptance testing.

Adjust the implementation sequence based on actual application deficiencies and technical dependencies.

## 24. Required documentation deliverables

Create or update the following documentation within the existing software governance framework.

If equivalent documents already exist, update them instead of creating duplicates.

| Document | Purpose |
|---|---|
| `USER-REQUIREMENTS.md` | Complete business and user requirements |
| `CURRENT-STATE-ASSESSMENT.md` | Existing application analysis |
| `REQUIREMENTS-TRACEABILITY-MATRIX.md` | Requirement-to-implementation mapping |
| `GAP-ANALYSIS.md` | Identified deficiencies |
| `TECHNICAL-ARCHITECTURE.md` | Proposed application architecture |
| `DATABASE-ASSESSMENT.md` | Database analysis and migration requirements |
| `IMPLEMENTATION-ROADMAP.md` | Phased development plan |
| `BUSINESS-DECISIONS.md` | Outstanding business decisions |
| `INTEGRATION-REGISTER.md` | Third-party integrations and dependencies |
| `SECURITY-ASSESSMENT.md` | Security and privacy findings |
| `ACCEPTANCE-CRITERIA.md` | Functional acceptance requirements |
| `TEST-PLAN.md` | Testing and verification strategy |
| `ADMIN-USER-GUIDE.md` | Administrative operating instructions |
| `DEPLOYMENT-READINESS.md` | Production readiness assessment |

All documentation must accurately reflect the existing application and verified implementation status.

## 25. Outstanding business decisions

Identify and request clarification regarding:

1. The legal relationship between Definitely Chosen LLC and the ministry.
2. Whether the ministry is a legally established nonprofit.
3. Whether donation processing is required.
4. Official branding and color selections.
5. Official product categories.
6. Physical versus digital greeting card fulfillment.
7. Customer-designed versus staff-designed greeting cards.
8. Greeting card pricing.
9. Free versus paid event registration.
10. Google Calendar synchronization direction and ownership.
11. Prayer request confidentiality and public prayer wall requirements.
12. Speaking engagement approval procedures.
13. Amazon commercial relationship.
14. Dot Card integration requirements.
15. Inventory and shipping fulfillment arrangements.
16. Official contact information.
17. Planned conferences and ministry initiatives for 2027.
18. Required administrative roles.

Ask questions one at a time, prioritizing decisions that materially affect implementation.

Do not invent answers or treat proposed functionality as approved business policy.

## 26. Implementation restrictions

You shall not:

- Rebuild the entire application without authorization.
- Remove functioning features.
- Delete existing customer or business records.
- Introduce duplicate databases or services unnecessarily.
- Modify production infrastructure without approval.
- Execute destructive database migrations.
- Expose credentials.
- Hardcode business information that should be administratively configurable.
- Fabricate application functionality or test results.
- Publish confidential information.
- Establish paid third-party services without approval.
- Bypass the existing software governance framework.
- Represent unverified business arrangements as established facts.

## 27. Definition of done

A requirement shall be considered complete only when:

1. The functionality is implemented.
2. Database dependencies are established.
3. Authentication and authorization are enforced where applicable.
4. Input validation is implemented.
5. Error handling is implemented.
6. Mobile responsiveness is verified.
7. Accessibility requirements are evaluated.
8. Functional testing is completed.
9. Security testing is completed where applicable.
10. Administrative controls are available where required.
11. Documentation is updated.
12. Requirements traceability is updated.
13. Acceptance criteria are satisfied.
14. Verification evidence is recorded.

## 28. Initial execution instructions

Begin with Phase 0 only.

Perform a read-only assessment of the existing application.

Provide an initial report containing:

- Executive summary.
- Current application architecture.
- Existing functionality inventory.
- Requirements coverage assessment.
- Missing functionality.
- Partially implemented functionality.
- Malfunctioning functionality.
- Security and privacy deficiencies.
- Database deficiencies.
- Integration deficiencies.
- Reusable components.
- Outstanding business decisions.
- Recommended implementation sequence.
- Estimated implementation complexity.
- Production readiness assessment.

Update the applicable software governance documents.

Present the findings and ask the first business clarification question.

Do not begin implementation until the assessment and proposed implementation plan have been reviewed and authorized.

Following approval, implement requirements incrementally, verify each completed requirement, update governance documentation, and maintain full requirements traceability throughout development.
