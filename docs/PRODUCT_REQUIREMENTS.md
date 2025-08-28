# Product Requirements Document: UNIGEHGEH - The University of Wisdom and Understanding

**Version:** 1.0
**Date:** 2024-08-01
**Author:** AI Prototyper
**Status:** In Development

---

## 1. Overview & Purpose

### 1.1. Project Summary
UNIGEHGEH is a satirical online learning platform inspired by the persona of "Professor GehGeh," a fictional character representing a charismatic and unconventional wisdom guru. The platform offers a suite of courses, a community forum, and a student dashboard, all centered around humorous and exaggerated "life advice" on topics like finance, relationships, and personal development. The project serves as both an engaging web application and a showcase of modern web development and AI integration capabilities.

### 1.2. Problem Statement
Many individuals seek practical life advice but are often met with generic, unrelatable content. There is an opportunity to create a unique educational experience that is not only informative but also highly entertaining and culturally resonant, particularly with a younger, internet-savvy audience. This platform addresses that by packaging wisdom in a humorous, meme-able format.

### 1.3. Goals & Objectives
*   **User Engagement:** To create a sticky and shareable user experience that encourages course completion, community participation, and social sharing.
*   **Monetization:** To establish a clear path to revenue through a tiered subscription model for course enrollment.
*   **Brand Building:** To build a strong, recognizable brand identity for "UNIGEHGEH" as a source of entertaining wisdom.
*   **Technical Showcase:** To demonstrate modern full-stack web development using Next.js, Firebase, and integrated AI features with Genkit.

### 1.4. Target Audience
*   **Primary:** Young adults (18-35) in Nigeria and the diaspora who are active on social media and familiar with "GehGeh"-style internet personalities. They appreciate humor, satire, and unconventional wisdom.
*   **Secondary:** Web developers and tech enthusiasts interested in a reference implementation of a modern Next.js application with a full feature set.

---

## 2. Functional Requirements

### 2.1. Public-Facing Website (`/app/(main)`)

#### 2.1.1. Homepage (`/`)
*   **Hero Section:** A visually impactful section with a background video, a bold headline ("Unlock Your Potential"), a subheading, and GehGeh's signature quote.
*   **Call-to-Action (CTA) Buttons:** Prominent buttons to "Explore Courses" and "Enroll Now."
*   **Featured Courses:** A section showcasing 3-4 key courses to attract user interest.
*   **Testimonials:** A section with quotes and avatars from fictional students praising the university.
*   **Sponsors:** A section displaying logos of fictional sponsors.
*   **Final CTA:** A concluding section encouraging users to enroll.

#### 2.1.2. Courses Page (`/courses`)
*   **Course Catalog:** Display all available courses in a grid layout.
*   **Course Card:** Each course should have a card showing a preview image/video, title, icon, short description, and duration.
*   **Dynamic Content:** Course data, including images, should be fetched from the Firestore database and local storage.
*   **Seeding:** If no courses are found in the database, the page should automatically seed the initial course data from a local file (`src/lib/courses.ts`).

#### 2.1.3. Enrollment Page (`/enroll`)
*   **Tiered Pricing:** Display three subscription tiers ("Seeker," "Enlightened," "Master") with different prices, descriptions, and feature lists.
*   **Visual Distinction:** The most popular tier should be visually highlighted.
*   **Comparison Table:** A detailed table comparing the features available in each tier.

#### 2.1.4. Examination Page (`/exam`)
This is a multi-step, stateful user flow.
*   **Step 1: Student ID Generation:**
    *   Users must input their full name and level.
    *   Users must upload a personal photo.
    *   An AI flow (`generateIdCard`) will be triggered to create a student ID card with the user's details and a generated matriculation number.
    *   The generated ID card must be displayed and be downloadable as a PNG.
*   **Step 2: Course Selection:**
    *   Users can select one or more courses they wish to be examined on. Courses must be fetched from Firestore.
*   **Step 3: Quiz:**
    *   A quiz is presented, combining all questions from the selected courses.
    *   Questions are displayed one at a time with multiple-choice options.
    *   Users receive immediate feedback (correct/incorrect) after submitting each answer.
*   **Step 4: Results & Certificate:**
    *   After the quiz, a results page shows the user's grade for each course.
    *   If the user passes all courses, a button to generate a "Certificate of Achievement" appears.
    *   The certificate is a React component (`<Certificate />`) populated with the student's name, results, and date.
    *   The certificate must be printable, with styles optimized for paper.

#### 2.1.5. Forum Page (`/forum`)
*   **Discussion Feed:** Display a list of recent forum posts.
*   **Post Structure:** Each post should show the author's name and avatar, title, content, and engagement stats (likes, comments).
*   **Static Content:** For this version, the forum content is hardcoded.

#### 2.1.6. About Page (`/about`)
*   **Founder Bio:** A section describing the fictional character "GehGeh."
*   **Mission Statement:** A section outlining the university's philosophy.
*   **Contact Form:** A simple contact form (UI only, no backend submission logic).

### 2.2. Student Dashboard (`/dashboard`)
*   **Authentication:** This page is for logged-in users (mocked for now).
*   **Learning Progress:** Display a list of enrolled courses with progress bars indicating completion percentage.
*   **Calendar:** Show an embedded calendar for "upcoming events."
*   **Recommended Courses:** Display a list of recommended courses to encourage further learning.

### 2.3. Admin Dashboard (`/admin`)

#### 2.3.1. Admin Authentication & Layout
*   **Login Page (`/admin/login`):** A secure login page for the administrator. It should authenticate against Firebase Auth, specifically for the email `admin@unigehgeh.com`.
*   **Protected Routes:** All routes under `/admin` must be protected, redirecting unauthenticated users to the login page.
*   **Dashboard Layout:** A persistent layout with a sidebar for navigation, a header with search and user profile, and a main content area.
*   **Search:** A global search bar in the header to filter content on pages like Courses, Users, and Forum.

#### 2.3.2. Overview Page (`/admin`)
*   **Key Metrics:** Display key statistics in cards (Total Students, Revenue, Active Courses, etc.).
*   **Data Visualization:** Show a bar chart for new user growth.
*   **Recent Activity Feed:** A list of recent events, like new enrollments or forum posts.

#### 2.3.3. Courses Management (`/admin/courses`)
*   **Course Table:** Display all courses from Firestore with details like title, status, price, and category.
*   **CRUD Operations:**
    *   **Create:** A form to add a new course, including title, description, video URL, price, category, and exam questions in JSON format.
    *   **Read:** View all courses in the table.
    *   **Update/Delete:** (UI only) Dropdown actions to edit or delete a course.

#### 2.3.4. Media Library (`/admin/media`)
*   **Media Table:** Display all uploaded media assets with a preview, title, type, and location.
*   **File Upload:**
    *   A form to upload new media files (images, videos).
    *   Users must provide a title and a location (e.g., "Homepage", "About Page", or a specific course title).
    *   The file is uploaded to Firebase Storage.
    *   Upload progress must be shown to the user.
*   **File Management:**
    *   **Replace:** Users must be able to replace an existing file with a new upload.
    *   **Edit:** Users can edit the title of a media item.
    *   **Delete:** Users can remove a media item from the library.
*   **Persistence:** Media item metadata is stored in the browser's local storage to ensure it persists across sessions and is reflected on the public site.

#### 2.3.5. Other Admin Pages (UI Only)
*   **Users (`/admin/users`):** A page with a table to display mock user data.
*   **Forum (`/admin/forum`):** A page with a table for moderating mock forum posts.
*   **Analytics (`/admin/analytics`):** A page with various charts for visualizing mock analytics data.
*   **Content (`/admin/content`):** A page with forms to manage mock site content.
*   **Settings (`/admin/settings`):** A page to manage mock site settings, including social media links.

---

## 3. Non-Functional Requirements

### 3.1. Technology Stack
*   **Framework:** Next.js (App Router)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS with ShadCN UI components.
*   **Backend-as-a-Service (BaaS):** Firebase (Authentication, Firestore, Storage).
*   **AI Integration:** Genkit for AI flows.

### 3.2. Performance
*   The application should be performant, with fast initial page loads.
*   Utilize Next.js server components where possible to reduce client-side JavaScript.
*   Images should be optimized using `next/image`.
*   Client-side data fetching should show loading states (e.g., skeletons) to improve perceived performance.

### 3.3. Scalability
*   The architecture should be scalable to handle a growing number of users and courses, leveraging the scalability of Firebase.
*   Code should be modular and organized for maintainability.

### 3.4. Security
*   Admin routes must be strictly protected.
*   Firebase security rules must be configured to prevent unauthorized data access (e.g., only authenticated users can write to specific parts of the database).
*   Sensitive information should not be exposed on the client side.

---

## 4. Future Scope (Out of Scope for v1.0)
*   Real payment gateway integration.
*   Real student login and dashboard functionality.
*   A fully functional forum with user-generated content.
*   AI-powered course content generation.
*   Dark mode theme.
*   CI/CD pipeline for automated deployments.
