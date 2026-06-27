-- ============================================================
-- T-GEIP: Telangana Graduate Employability & Income Protection
-- Complete PostgreSQL Database Schema v1.0
-- ============================================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- ENUM TYPES
-- ============================================================
CREATE TYPE user_status AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED', 'PENDING_VERIFICATION');
CREATE TYPE gender_type AS ENUM ('MALE', 'FEMALE', 'TRANSGENDER', 'OTHER');
CREATE TYPE role_name AS ENUM ('GRADUATE', 'EMPLOYER', 'INSTITUTION', 'INSURANCE', 'ADMIN', 'SUPER_ADMIN');
CREATE TYPE graduate_status AS ENUM ('NEW_GRADUATE', 'ACTIVE_JOB_SEEKER', 'BENEFIT_ELIGIBLE', 'EMPLOYED', 'BENEFIT_COMPLETED', 'SUSPENDED');
CREATE TYPE skill_proficiency AS ENUM ('BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT');
CREATE TYPE employability_category AS ENUM ('HIGH', 'MEDIUM', 'LOW', 'AT_RISK');
CREATE TYPE job_status AS ENUM ('ACTIVE', 'PAUSED', 'CLOSED', 'FILLED');
CREATE TYPE application_status AS ENUM ('APPLIED', 'SHORTLISTED', 'INTERVIEW_SCHEDULED', 'INTERVIEW_COMPLETED', 'OFFERED', 'HIRED', 'REJECTED', 'WITHDRAWN');
CREATE TYPE interview_mode AS ENUM ('IN_PERSON', 'VIDEO', 'PHONE', 'PANEL');
CREATE TYPE interview_outcome AS ENUM ('SELECTED', 'REJECTED', 'ON_HOLD', 'NO_SHOW', 'PENDING');
CREATE TYPE employment_verification_source AS ENUM ('EMPLOYER', 'EPFO', 'ESIC', 'PAYROLL', 'SELF_DECLARATION', 'DIGILOCKER');
CREATE TYPE beneficiary_status AS ENUM ('PENDING_APPROVAL', 'ACTIVE', 'PAUSED', 'COMPLETED', 'TERMINATED', 'REJECTED');
CREATE TYPE payment_status AS ENUM ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'REFUNDED');
CREATE TYPE claim_status AS ENUM ('SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'PAID', 'APPEALED');
CREATE TYPE fraud_severity AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');
CREATE TYPE fraud_case_status AS ENUM ('OPEN', 'UNDER_INVESTIGATION', 'RESOLVED', 'DISMISSED');
CREATE TYPE fraud_type AS ENUM ('DUPLICATE_IDENTITY', 'FAKE_EMPLOYMENT', 'MULTIPLE_ENROLLMENT', 'FAKE_INSTITUTION', 'BENEFIT_FRAUD', 'DOCUMENT_FORGERY');
CREATE TYPE notification_channel AS ENUM ('SMS', 'EMAIL', 'WHATSAPP', 'PUSH', 'IN_APP');
CREATE TYPE notification_status AS ENUM ('PENDING', 'SENT', 'DELIVERED', 'FAILED', 'READ');
CREATE TYPE employer_size AS ENUM ('STARTUP', 'SMALL', 'MEDIUM', 'LARGE', 'ENTERPRISE');
CREATE TYPE completion_status AS ENUM ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'DROPPED');

-- ============================================================
-- MASTER / REFERENCE TABLES
-- ============================================================

CREATE TABLE districts (
    district_id     UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    district_name   VARCHAR(100) NOT NULL UNIQUE,
    district_code   VARCHAR(10) NOT NULL UNIQUE,
    headquarter     VARCHAR(100),
    area_sq_km      DECIMAL(10,2),
    population      BIGINT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE industries (
    industry_id     UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    industry_name   VARCHAR(100) NOT NULL UNIQUE,
    industry_code   VARCHAR(20) NOT NULL UNIQUE,
    sector          VARCHAR(100),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE skills (
    skill_id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    skill_name      VARCHAR(100) NOT NULL UNIQUE,
    category        VARCHAR(100) NOT NULL,
    sub_category    VARCHAR(100),
    is_technical    BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- USER & AUTH TABLES
-- ============================================================

CREATE TABLE users (
    user_id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tcid            VARCHAR(20) UNIQUE,            -- Telangana Career ID
    aadhaar_hash    VARCHAR(64),                   -- SHA-256 hash only, NEVER plaintext
    first_name      VARCHAR(100) NOT NULL,
    last_name       VARCHAR(100) NOT NULL,
    gender          gender_type,
    dob             DATE,
    mobile          VARCHAR(15) NOT NULL UNIQUE,
    email           VARCHAR(255) UNIQUE,
    district_id     UUID REFERENCES districts(district_id),
    address         TEXT,
    city            VARCHAR(100),
    pincode         VARCHAR(10),
    profile_photo   TEXT,                          -- URL to stored photo
    status          user_status NOT NULL DEFAULT 'PENDING_VERIFICATION',
    aadhaar_verified BOOLEAN NOT NULL DEFAULT FALSE,
    mobile_verified  BOOLEAN NOT NULL DEFAULT FALSE,
    email_verified   BOOLEAN NOT NULL DEFAULT FALSE,
    mfa_enabled     BOOLEAN NOT NULL DEFAULT FALSE,
    mfa_secret      TEXT,                          -- Encrypted TOTP secret
    last_login_at   TIMESTAMPTZ,
    last_login_ip   VARCHAR(45),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE roles (
    role_id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    role_name       role_name NOT NULL UNIQUE,
    description     TEXT,
    permissions     JSONB NOT NULL DEFAULT '[]',   -- Array of permission strings
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE user_roles (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    role_id         UUID NOT NULL REFERENCES roles(role_id) ON DELETE CASCADE,
    assigned_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    assigned_by     UUID REFERENCES users(user_id),
    UNIQUE(user_id, role_id)
);

CREATE TABLE auth_sessions (
    session_id      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    refresh_token_hash VARCHAR(64) NOT NULL UNIQUE,
    ip_address      VARCHAR(45),
    user_agent      TEXT,
    expires_at      TIMESTAMPTZ NOT NULL,
    revoked         BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE otp_requests (
    otp_id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID REFERENCES users(user_id) ON DELETE CASCADE,
    mobile          VARCHAR(15),
    otp_hash        VARCHAR(64) NOT NULL,          -- SHA-256 hash of OTP
    purpose         VARCHAR(50) NOT NULL,          -- LOGIN, REGISTER, RESET, AADHAAR
    attempts        INT NOT NULL DEFAULT 0,
    max_attempts    INT NOT NULL DEFAULT 3,
    expires_at      TIMESTAMPTZ NOT NULL,
    used            BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- INSTITUTION TABLES
-- ============================================================

CREATE TABLE institutions (
    institution_id  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID REFERENCES users(user_id),
    institution_name VARCHAR(255) NOT NULL,
    institution_code VARCHAR(50) UNIQUE,
    institution_type VARCHAR(50),                  -- UNIVERSITY, COLLEGE, POLYTECHNIC, ITI
    affiliation     VARCHAR(255),
    district_id     UUID REFERENCES districts(district_id),
    address         TEXT,
    website         VARCHAR(255),
    naac_grade      VARCHAR(5),
    aishe_code      VARCHAR(20),
    contact_person  VARCHAR(100),
    contact_phone   VARCHAR(15),
    contact_email   VARCHAR(255),
    is_verified     BOOLEAN NOT NULL DEFAULT FALSE,
    verified_at     TIMESTAMPTZ,
    verified_by     UUID REFERENCES users(user_id),
    status          user_status NOT NULL DEFAULT 'PENDING_VERIFICATION',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- GRADUATE TABLES
-- ============================================================

CREATE TABLE graduates (
    graduate_id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id             UUID NOT NULL UNIQUE REFERENCES users(user_id) ON DELETE CASCADE,
    tcid                VARCHAR(20) UNIQUE NOT NULL,
    institution_id      UUID REFERENCES institutions(institution_id),
    graduation_year     INT NOT NULL,
    degree              VARCHAR(255) NOT NULL,
    specialization      VARCHAR(255),
    cgpa                DECIMAL(4,2),
    percentage          DECIMAL(5,2),
    employability_score DECIMAL(5,2) DEFAULT 0,
    employability_category employability_category DEFAULT 'AT_RISK',
    current_status      graduate_status NOT NULL DEFAULT 'NEW_GRADUATE',
    benefit_start_date  DATE,
    benefit_end_date    DATE,
    employment_date     DATE,
    preferred_district_id UUID REFERENCES districts(district_id),
    preferred_industry_id UUID REFERENCES industries(industry_id),
    expected_salary_min INT,
    expected_salary_max INT,
    is_differently_abled BOOLEAN DEFAULT FALSE,
    disability_type     VARCHAR(100),
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE education_history (
    education_id    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graduate_id     UUID NOT NULL REFERENCES graduates(graduate_id) ON DELETE CASCADE,
    institution_id  UUID REFERENCES institutions(institution_id),
    institution_name VARCHAR(255) NOT NULL,
    qualification   VARCHAR(255) NOT NULL,
    specialization  VARCHAR(255),
    score           DECIMAL(5,2),
    score_type      VARCHAR(10) DEFAULT 'PERCENTAGE',   -- CGPA or PERCENTAGE
    year_from       INT,
    year_completed  INT NOT NULL,
    is_highest      BOOLEAN NOT NULL DEFAULT FALSE,
    certificate_url TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE graduate_skills (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graduate_id     UUID NOT NULL REFERENCES graduates(graduate_id) ON DELETE CASCADE,
    skill_id        UUID NOT NULL REFERENCES skills(skill_id),
    proficiency     skill_proficiency NOT NULL DEFAULT 'BEGINNER',
    years_experience DECIMAL(3,1),
    verified        BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(graduate_id, skill_id)
);

CREATE TABLE certifications (
    certification_id    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graduate_id         UUID NOT NULL REFERENCES graduates(graduate_id) ON DELETE CASCADE,
    certification_name  VARCHAR(255) NOT NULL,
    provider            VARCHAR(255) NOT NULL,
    credential_id       VARCHAR(100),
    issue_date          DATE NOT NULL,
    expiry_date         DATE,
    certificate_url     TEXT,
    is_verified         BOOLEAN NOT NULL DEFAULT FALSE,
    verified_by_provider BOOLEAN NOT NULL DEFAULT FALSE,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE projects (
    project_id      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graduate_id     UUID NOT NULL REFERENCES graduates(graduate_id) ON DELETE CASCADE,
    project_name    VARCHAR(255) NOT NULL,
    description     TEXT,
    tech_stack      TEXT[],
    project_url     TEXT,
    github_url      TEXT,
    start_date      DATE,
    end_date        DATE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- EMPLOYABILITY ENGINE TABLES
-- ============================================================

CREATE TABLE assessments (
    assessment_id   UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    assessment_name VARCHAR(255) NOT NULL,
    category        VARCHAR(100) NOT NULL,
    description     TEXT,
    duration_mins   INT NOT NULL DEFAULT 60,
    total_marks     INT NOT NULL DEFAULT 100,
    pass_marks      INT NOT NULL DEFAULT 40,
    instructions    TEXT,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE assessment_questions (
    question_id     UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    assessment_id   UUID NOT NULL REFERENCES assessments(assessment_id) ON DELETE CASCADE,
    question_text   TEXT NOT NULL,
    question_type   VARCHAR(20) NOT NULL,   -- MCQ, FILL, ESSAY, CODE
    options         JSONB,                  -- For MCQ: [{text, is_correct}]
    correct_answer  TEXT,
    marks           INT NOT NULL DEFAULT 1,
    difficulty      VARCHAR(20) DEFAULT 'MEDIUM',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE assessment_results (
    result_id       UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graduate_id     UUID NOT NULL REFERENCES graduates(graduate_id) ON DELETE CASCADE,
    assessment_id   UUID NOT NULL REFERENCES assessments(assessment_id),
    score           DECIMAL(5,2) NOT NULL,
    percentage      DECIMAL(5,2) NOT NULL,
    passed          BOOLEAN NOT NULL DEFAULT FALSE,
    time_taken_mins INT,
    answers         JSONB,                  -- Stored answers
    date_taken      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    attempt_number  INT NOT NULL DEFAULT 1,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE employability_scores (
    score_id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graduate_id         UUID NOT NULL REFERENCES graduates(graduate_id) ON DELETE CASCADE,
    overall_score       DECIMAL(5,2) NOT NULL,
    academic_score      DECIMAL(5,2) NOT NULL DEFAULT 0,
    skill_score         DECIMAL(5,2) NOT NULL DEFAULT 0,
    assessment_score    DECIMAL(5,2) NOT NULL DEFAULT 0,
    profile_score       DECIMAL(5,2) NOT NULL DEFAULT 0,
    certification_score DECIMAL(5,2) NOT NULL DEFAULT 0,
    category            employability_category NOT NULL,
    score_breakdown     JSONB,             -- Detailed scoring breakdown
    computed_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    is_current          BOOLEAN NOT NULL DEFAULT TRUE
);

-- ============================================================
-- SKILL DEVELOPMENT TABLES
-- ============================================================

CREATE TABLE courses (
    course_id       UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_name     VARCHAR(255) NOT NULL,
    provider        VARCHAR(255) NOT NULL,
    description     TEXT,
    duration_hours  INT,
    domain          VARCHAR(100),
    level           VARCHAR(20) DEFAULT 'BEGINNER',
    course_url      TEXT,
    is_free         BOOLEAN NOT NULL DEFAULT FALSE,
    price           DECIMAL(10,2),
    language        VARCHAR(50) DEFAULT 'Telugu/English',
    skill_ids       UUID[],                -- Skills this course covers
    certificate_provided BOOLEAN DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE course_enrollments (
    enrollment_id   UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graduate_id     UUID NOT NULL REFERENCES graduates(graduate_id) ON DELETE CASCADE,
    course_id       UUID NOT NULL REFERENCES courses(course_id),
    progress        DECIMAL(5,2) NOT NULL DEFAULT 0,
    completion_status completion_status NOT NULL DEFAULT 'NOT_STARTED',
    enrolled_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    completed_at    TIMESTAMPTZ,
    certificate_url TEXT,
    UNIQUE(graduate_id, course_id)
);

-- ============================================================
-- EMPLOYER & JOB TABLES
-- ============================================================

CREATE TABLE employers (
    employer_id     UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID REFERENCES users(user_id),
    company_name    VARCHAR(255) NOT NULL,
    company_code    VARCHAR(50) UNIQUE,
    industry_id     UUID REFERENCES industries(industry_id),
    company_size    employer_size NOT NULL DEFAULT 'SMALL',
    website         VARCHAR(255),
    description     TEXT,
    logo_url        TEXT,
    headquarters    VARCHAR(255),
    district_id     UUID REFERENCES districts(district_id),
    cin_number      VARCHAR(21),           -- Company Identification Number
    gstin           VARCHAR(15),
    epfo_code       VARCHAR(50),
    contact_person  VARCHAR(100),
    contact_phone   VARCHAR(15),
    contact_email   VARCHAR(255),
    is_verified     BOOLEAN NOT NULL DEFAULT FALSE,
    verified_at     TIMESTAMPTZ,
    status          user_status NOT NULL DEFAULT 'PENDING_VERIFICATION',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE jobs (
    job_id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employer_id     UUID NOT NULL REFERENCES employers(employer_id) ON DELETE CASCADE,
    title           VARCHAR(255) NOT NULL,
    description     TEXT NOT NULL,
    requirements    TEXT,
    responsibilities TEXT,
    location        VARCHAR(255),
    district_id     UUID REFERENCES districts(district_id),
    industry_id     UUID REFERENCES industries(industry_id),
    required_skills UUID[],
    preferred_skills UUID[],
    min_qualification VARCHAR(100),
    experience_min  INT DEFAULT 0,
    experience_max  INT DEFAULT 2,
    salary_min      INT,
    salary_max      INT,
    job_type        VARCHAR(50) DEFAULT 'FULL_TIME',
    work_mode       VARCHAR(20) DEFAULT 'OFFICE',   -- OFFICE, REMOTE, HYBRID
    openings        INT NOT NULL DEFAULT 1,
    application_deadline DATE,
    status          job_status NOT NULL DEFAULT 'ACTIVE',
    views_count     INT NOT NULL DEFAULT 0,
    applications_count INT NOT NULL DEFAULT 0,
    posted_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    closed_at       TIMESTAMPTZ
);

CREATE TABLE job_applications (
    application_id  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graduate_id     UUID NOT NULL REFERENCES graduates(graduate_id) ON DELETE CASCADE,
    job_id          UUID NOT NULL REFERENCES jobs(job_id) ON DELETE CASCADE,
    cover_letter    TEXT,
    resume_url      TEXT,
    match_score     DECIMAL(5,2),          -- AI-computed match percentage
    status          application_status NOT NULL DEFAULT 'APPLIED',
    status_history  JSONB DEFAULT '[]',    -- [{status, timestamp, note}]
    applied_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(graduate_id, job_id)
);

CREATE TABLE interviews (
    interview_id    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    application_id  UUID NOT NULL REFERENCES job_applications(application_id) ON DELETE CASCADE,
    interview_date  TIMESTAMPTZ NOT NULL,
    interview_mode  interview_mode NOT NULL DEFAULT 'IN_PERSON',
    venue           TEXT,
    meeting_link    TEXT,
    interviewer_name VARCHAR(255),
    instructions    TEXT,
    outcome         interview_outcome DEFAULT 'PENDING',
    feedback        TEXT,
    rating          INT,                   -- 1-5 rating
    completed_at    TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- EMPLOYMENT TRACKING
-- ============================================================

CREATE TABLE employment_records (
    employment_id       UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graduate_id         UUID NOT NULL REFERENCES graduates(graduate_id) ON DELETE CASCADE,
    employer_id         UUID REFERENCES employers(employer_id),
    company_name        VARCHAR(255) NOT NULL,
    job_title           VARCHAR(255),
    industry_id         UUID REFERENCES industries(industry_id),
    district_id         UUID REFERENCES districts(district_id),
    joining_date        DATE NOT NULL,
    leaving_date        DATE,
    salary              INT,
    is_current          BOOLEAN NOT NULL DEFAULT TRUE,
    verification_source employment_verification_source NOT NULL,
    verification_ref    VARCHAR(255),       -- EPFO UAN / ESIC reference
    is_verified         BOOLEAN NOT NULL DEFAULT FALSE,
    verified_at         TIMESTAMPTZ,
    verified_by         UUID REFERENCES users(user_id),
    epfo_uan            VARCHAR(20),
    esic_number         VARCHAR(20),
    offer_letter_url    TEXT,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- BENEFIT MANAGEMENT
-- ============================================================

CREATE TABLE benefit_plans (
    plan_id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    plan_name       VARCHAR(255) NOT NULL,
    plan_code       VARCHAR(50) UNIQUE NOT NULL,
    description     TEXT,
    duration_months INT NOT NULL DEFAULT 12,
    monthly_amount  DECIMAL(10,2) NOT NULL,
    eligibility_cgpa_min DECIMAL(4,2),
    eligibility_year_gap_max INT DEFAULT 1,
    target_category employability_category[],
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE beneficiaries (
    beneficiary_id  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graduate_id     UUID NOT NULL UNIQUE REFERENCES graduates(graduate_id) ON DELETE CASCADE,
    plan_id         UUID NOT NULL REFERENCES benefit_plans(plan_id),
    start_date      DATE NOT NULL,
    end_date        DATE NOT NULL,
    total_amount    DECIMAL(10,2) NOT NULL,
    disbursed_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
    months_completed INT NOT NULL DEFAULT 0,
    status          beneficiary_status NOT NULL DEFAULT 'PENDING_APPROVAL',
    approved_by     UUID REFERENCES users(user_id),
    approved_at     TIMESTAMPTZ,
    terminated_at   TIMESTAMPTZ,
    termination_reason TEXT,
    bank_account    VARCHAR(30),           -- Encrypted
    ifsc_code       VARCHAR(15),
    account_name    VARCHAR(255),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE benefit_payments (
    payment_id      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    beneficiary_id  UUID NOT NULL REFERENCES beneficiaries(beneficiary_id) ON DELETE CASCADE,
    payment_month   INT NOT NULL,           -- 1-based month number in the plan
    amount          DECIMAL(10,2) NOT NULL,
    payment_date    DATE,
    payment_status  payment_status NOT NULL DEFAULT 'PENDING',
    transaction_ref VARCHAR(100),
    payment_mode    VARCHAR(50) DEFAULT 'BANK_TRANSFER',
    bank_ref_number VARCHAR(100),
    failure_reason  TEXT,
    scheduled_date  DATE NOT NULL,
    processed_at    TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- INSURANCE TABLES
-- ============================================================

CREATE TABLE insurance_policies (
    policy_id       UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    policy_number   VARCHAR(50) NOT NULL UNIQUE,
    provider        VARCHAR(255) NOT NULL,
    policy_name     VARCHAR(255) NOT NULL,
    coverage_amount DECIMAL(12,2) NOT NULL,
    premium_amount  DECIMAL(10,2),
    coverage_details JSONB,
    start_date      DATE NOT NULL,
    end_date        DATE NOT NULL,
    terms_url       TEXT,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE graduate_policies (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graduate_id     UUID NOT NULL REFERENCES graduates(graduate_id),
    policy_id       UUID NOT NULL REFERENCES insurance_policies(policy_id),
    enrollment_date DATE NOT NULL,
    expiry_date     DATE,
    status          VARCHAR(30) DEFAULT 'ACTIVE',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(graduate_id, policy_id)
);

CREATE TABLE claims (
    claim_id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    policy_id       UUID NOT NULL REFERENCES insurance_policies(policy_id),
    graduate_id     UUID NOT NULL REFERENCES graduates(graduate_id),
    claim_number    VARCHAR(50) UNIQUE NOT NULL,
    claim_date      DATE NOT NULL,
    claim_amount    DECIMAL(12,2) NOT NULL,
    approved_amount DECIMAL(12,2),
    claim_type      VARCHAR(100),
    description     TEXT,
    documents       JSONB DEFAULT '[]',    -- [{name, url, type}]
    status          claim_status NOT NULL DEFAULT 'SUBMITTED',
    reviewed_by     UUID REFERENCES users(user_id),
    reviewed_at     TIMESTAMPTZ,
    rejection_reason TEXT,
    payment_date    DATE,
    payment_ref     VARCHAR(100),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- FRAUD MANAGEMENT
-- ============================================================

CREATE TABLE fraud_rules (
    rule_id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    rule_name       VARCHAR(255) NOT NULL UNIQUE,
    rule_code       VARCHAR(50) NOT NULL UNIQUE,
    description     TEXT,
    severity        fraud_severity NOT NULL DEFAULT 'MEDIUM',
    score_weight    INT NOT NULL DEFAULT 10,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    rule_logic      JSONB,                 -- Rule conditions in JSON
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE fraud_cases (
    case_id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graduate_id     UUID NOT NULL REFERENCES graduates(graduate_id) ON DELETE CASCADE,
    fraud_score     DECIMAL(5,2) NOT NULL DEFAULT 0,
    fraud_type      fraud_type NOT NULL,
    triggered_rules UUID[],               -- Array of fraud_rule IDs
    evidence        JSONB DEFAULT '[]',
    status          fraud_case_status NOT NULL DEFAULT 'OPEN',
    assigned_to     UUID REFERENCES users(user_id),
    resolution      TEXT,
    resolved_at     TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE fraud_alerts (
    alert_id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id         UUID REFERENCES fraud_cases(case_id),
    graduate_id     UUID NOT NULL REFERENCES graduates(graduate_id),
    rule_id         UUID NOT NULL REFERENCES fraud_rules(rule_id),
    alert_message   TEXT NOT NULL,
    is_acknowledged BOOLEAN NOT NULL DEFAULT FALSE,
    acknowledged_by UUID REFERENCES users(user_id),
    acknowledged_at TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- WORKFORCE INTELLIGENCE
-- ============================================================

CREATE TABLE skill_demand (
    demand_id       UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    district_id     UUID NOT NULL REFERENCES districts(district_id),
    industry_id     UUID NOT NULL REFERENCES industries(industry_id),
    skill_id        UUID NOT NULL REFERENCES skills(skill_id),
    demand_score    DECIMAL(5,2) NOT NULL DEFAULT 0,
    demand_count    INT,
    period_month    INT NOT NULL,
    period_year     INT NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(district_id, industry_id, skill_id, period_month, period_year)
);

CREATE TABLE workforce_forecasts (
    forecast_id     UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    district_id     UUID NOT NULL REFERENCES districts(district_id),
    industry_id     UUID NOT NULL REFERENCES industries(industry_id),
    forecast_year   INT NOT NULL,
    forecast_quarter INT,
    demand_count    INT NOT NULL,
    supply_count    INT NOT NULL,
    gap_count       INT GENERATED ALWAYS AS (demand_count - supply_count) STORED,
    avg_salary      DECIMAL(10,2),
    data_source     VARCHAR(100),
    submitted_by    UUID REFERENCES employers(employer_id),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(district_id, industry_id, forecast_year, forecast_quarter)
);

-- ============================================================
-- NOTIFICATION SYSTEM
-- ============================================================

CREATE TABLE notifications (
    notification_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    title           VARCHAR(255) NOT NULL,
    message         TEXT NOT NULL,
    channel         notification_channel NOT NULL DEFAULT 'IN_APP',
    template_id     VARCHAR(100),
    template_data   JSONB,
    status          notification_status NOT NULL DEFAULT 'PENDING',
    sent_at         TIMESTAMPTZ,
    delivered_at    TIMESTAMPTZ,
    read_at         TIMESTAMPTZ,
    error_message   TEXT,
    retry_count     INT NOT NULL DEFAULT 0,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE notification_templates (
    template_id     UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    template_code   VARCHAR(100) NOT NULL UNIQUE,
    title           VARCHAR(255) NOT NULL,
    body_sms        TEXT,
    body_email      TEXT,
    body_whatsapp   TEXT,
    body_inapp      TEXT,
    variables       TEXT[],
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- REPORTING
-- ============================================================

CREATE TABLE reports (
    report_id       UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    report_name     VARCHAR(255) NOT NULL,
    report_type     VARCHAR(50) NOT NULL,   -- DAILY, MONTHLY, QUARTERLY, ANNUAL, CUSTOM
    report_category VARCHAR(100),
    parameters      JSONB,
    file_url        TEXT,
    file_format     VARCHAR(10),            -- PDF, EXCEL, CSV
    generated_by    UUID REFERENCES users(user_id),
    generated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    status          VARCHAR(20) DEFAULT 'PENDING'
);

-- ============================================================
-- AUDIT TABLES
-- ============================================================

CREATE TABLE audit_logs (
    audit_id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID REFERENCES users(user_id),
    action          VARCHAR(100) NOT NULL,
    entity          VARCHAR(100) NOT NULL,
    entity_id       UUID,
    old_value       JSONB,
    new_value       JSONB,
    ip_address      VARCHAR(45),
    user_agent      TEXT,
    session_id      UUID,
    result          VARCHAR(20) DEFAULT 'SUCCESS',   -- SUCCESS, FAILURE
    error_message   TEXT,
    timestamp       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE system_configs (
    config_id       UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    config_key      VARCHAR(100) NOT NULL UNIQUE,
    config_value    TEXT NOT NULL,
    config_type     VARCHAR(20) DEFAULT 'STRING',
    description     TEXT,
    is_sensitive    BOOLEAN NOT NULL DEFAULT FALSE,
    updated_by      UUID REFERENCES users(user_id),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================

-- Users
CREATE INDEX idx_users_mobile ON users(mobile);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_aadhaar_hash ON users(aadhaar_hash);
CREATE INDEX idx_users_district ON users(district_id);
CREATE INDEX idx_users_status ON users(status);

-- Graduates
CREATE INDEX idx_graduates_user ON graduates(user_id);
CREATE INDEX idx_graduates_tcid ON graduates(tcid);
CREATE INDEX idx_graduates_status ON graduates(current_status);
CREATE INDEX idx_graduates_score ON graduates(employability_score DESC);
CREATE INDEX idx_graduates_institution ON graduates(institution_id);
CREATE INDEX idx_graduates_year ON graduates(graduation_year);

-- Jobs
CREATE INDEX idx_jobs_employer ON jobs(employer_id);
CREATE INDEX idx_jobs_status ON jobs(status);
CREATE INDEX idx_jobs_district ON jobs(district_id);
CREATE INDEX idx_jobs_industry ON jobs(industry_id);
CREATE INDEX idx_jobs_posted ON jobs(posted_at DESC);

-- Applications
CREATE INDEX idx_applications_graduate ON job_applications(graduate_id);
CREATE INDEX idx_applications_job ON job_applications(job_id);
CREATE INDEX idx_applications_status ON job_applications(status);

-- Benefits
CREATE INDEX idx_beneficiaries_graduate ON beneficiaries(graduate_id);
CREATE INDEX idx_beneficiaries_status ON beneficiaries(status);
CREATE INDEX idx_benefit_payments_status ON benefit_payments(payment_status);
CREATE INDEX idx_benefit_payments_scheduled ON benefit_payments(scheduled_date);

-- Fraud
CREATE INDEX idx_fraud_cases_graduate ON fraud_cases(graduate_id);
CREATE INDEX idx_fraud_cases_status ON fraud_cases(status);
CREATE INDEX idx_fraud_cases_score ON fraud_cases(fraud_score DESC);

-- Audit
CREATE INDEX idx_audit_user ON audit_logs(user_id);
CREATE INDEX idx_audit_entity ON audit_logs(entity, entity_id);
CREATE INDEX idx_audit_timestamp ON audit_logs(timestamp DESC);

-- Notifications
CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_status ON notifications(status);

-- ============================================================
-- TRIGGERS
-- ============================================================

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_graduates_updated_at BEFORE UPDATE ON graduates FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_institutions_updated_at BEFORE UPDATE ON institutions FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_employers_updated_at BEFORE UPDATE ON employers FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_jobs_updated_at BEFORE UPDATE ON jobs FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_applications_updated_at BEFORE UPDATE ON job_applications FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_beneficiaries_updated_at BEFORE UPDATE ON beneficiaries FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_claims_updated_at BEFORE UPDATE ON claims FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_fraud_cases_updated_at BEFORE UPDATE ON fraud_cases FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- TCID Generator Trigger
CREATE OR REPLACE FUNCTION generate_tcid()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.tcid IS NULL OR NEW.tcid = '' THEN
        NEW.tcid := 'TG' || TO_CHAR(NOW(), 'YY') || LPAD(FLOOR(RANDOM() * 999999999)::TEXT, 9, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_graduates_tcid BEFORE INSERT ON graduates FOR EACH ROW EXECUTE FUNCTION generate_tcid();

-- ============================================================
-- SEED: ROLES
-- ============================================================
INSERT INTO roles (role_name, description, permissions) VALUES
('GRADUATE',    'Graduate beneficiary',       '["graduate:read","graduate:write","jobs:read","benefits:read"]'),
('EMPLOYER',    'Registered employer',         '["jobs:write","candidates:read","hiring:write"]'),
('INSTITUTION', 'Educational institution',     '["students:write","placement:read","verification:write"]'),
('INSURANCE',   'Insurance provider',          '["claims:write","policies:read","payments:read"]'),
('ADMIN',       'Government administrator',    '["*"]'),
('SUPER_ADMIN', 'Super administrator',         '["*"]');

-- ============================================================
-- SEED: TELANGANA DISTRICTS (33)
-- ============================================================
INSERT INTO districts (district_name, district_code) VALUES
('Hyderabad', 'HYD'), ('Rangareddy', 'RR'), ('Medchal-Malkajgiri', 'MCM'),
('Sangareddy', 'SRD'), ('Vikarabad', 'VKB'), ('Medak', 'MDK'),
('Siddipet', 'SDP'), ('Karimnagar', 'KMR'), ('Jagtial', 'JTL'),
('Peddapalli', 'PDP'), ('Rajanna Sircilla', 'RS'), ('Nizamabad', 'NZB'),
('Kamareddy', 'KMD'), ('Nirmal', 'NRL'), ('Adilabad', 'ADB'),
('Kumuram Bheem', 'KB'), ('Mancherial', 'MCL'), ('Bhadradri Kothagudem', 'BK'),
('Khammam', 'KHM'), ('Suryapet', 'SRP'), ('Nalgonda', 'NLG'),
('Yadadri Bhuvanagiri', 'YBG'), ('Mahbubnagar', 'MBN'), ('Nagarkurnool', 'NKL'),
('Wanaparthy', 'WNP'), ('Jogulamba Gadwal', 'JG'), ('Narayanpet', 'NRP'),
('Mahabuabad', 'MBA'), ('Mulugu', 'MLG'), ('Bhupalapally', 'BPL'),
('Jayashankar Bhupalpally', 'JSB'), ('Warangal Urban', 'WGU'), ('Warangal Rural', 'WGR');

-- ============================================================
-- SEED: INDUSTRIES
-- ============================================================
INSERT INTO industries (industry_name, industry_code, sector) VALUES
('Information Technology', 'IT', 'Technology'),
('Information Technology Enabled Services', 'ITES', 'Technology'),
('Pharmaceuticals & Life Sciences', 'PHARMA', 'Healthcare'),
('Manufacturing', 'MFG', 'Industry'),
('Agriculture & Allied', 'AGRI', 'Agriculture'),
('Banking & Financial Services', 'BFSI', 'Finance'),
('Healthcare & Hospitals', 'HEALTH', 'Healthcare'),
('Education & Training', 'EDU', 'Education'),
('Construction & Real Estate', 'CONST', 'Infrastructure'),
('Retail & E-Commerce', 'RETAIL', 'Commerce'),
('Textiles & Apparel', 'TEXTILE', 'Manufacturing'),
('Automotive', 'AUTO', 'Manufacturing'),
('Logistics & Supply Chain', 'LOGI', 'Logistics'),
('Media & Entertainment', 'MEDIA', 'Creative'),
('Government & Public Sector', 'GOVT', 'Government'),
('Tourism & Hospitality', 'TOUR', 'Services'),
('Telecommunications', 'TELECOM', 'Technology'),
('Energy & Power', 'ENERGY', 'Energy'),
('Food Processing', 'FOOD', 'Manufacturing'),
('Defence & Aerospace', 'DEF', 'Defence');

-- ============================================================
-- SEED: SKILLS
-- ============================================================
INSERT INTO skills (skill_name, category, is_technical) VALUES
-- Technical
('Python Programming', 'Programming', true),
('Java Programming', 'Programming', true),
('JavaScript', 'Programming', true),
('React.js', 'Frontend', true),
('Node.js', 'Backend', true),
('SQL/Database', 'Database', true),
('Data Analysis', 'Data Science', true),
('Machine Learning', 'AI/ML', true),
('Cloud Computing (AWS)', 'Cloud', true),
('Cloud Computing (Azure)', 'Cloud', true),
('DevOps', 'DevOps', true),
('Cybersecurity', 'Security', true),
('Mobile App Development', 'Mobile', true),
('UI/UX Design', 'Design', true),
('Embedded Systems', 'Electronics', true),
('AutoCAD', 'Engineering', true),
('Circuit Design', 'Electronics', true),
('Welding & Fabrication', 'Mechanical', true),
('CNC Machine Operation', 'Manufacturing', true),
('Quality Control', 'Manufacturing', true),
-- Soft Skills
('Communication', 'Soft Skills', false),
('Leadership', 'Soft Skills', false),
('Problem Solving', 'Soft Skills', false),
('Teamwork', 'Soft Skills', false),
('Time Management', 'Soft Skills', false),
('Critical Thinking', 'Soft Skills', false),
('Adaptability', 'Soft Skills', false),
('Customer Service', 'Soft Skills', false),
('Sales & Marketing', 'Business', false),
('Accounting & Finance', 'Business', false);

-- ============================================================
-- SEED: BENEFIT PLANS
-- ============================================================
INSERT INTO benefit_plans (plan_name, plan_code, description, duration_months, monthly_amount, target_category) VALUES
('Standard Graduate Support', 'SGS-2024', 'Standard monthly support for eligible graduates', 12, 3000.00, ARRAY['MEDIUM', 'LOW', 'AT_RISK']::employability_category[]),
('AT-Risk Graduate Support', 'AGS-2024', 'Enhanced support for at-risk graduates with intensive skilling', 18, 4000.00, ARRAY['AT_RISK']::employability_category[]),
('High Achiever Transition', 'HAT-2024', 'Short-term support for high achievers during job transition', 6, 5000.00, ARRAY['HIGH']::employability_category[]);

-- ============================================================
-- SEED: FRAUD RULES
-- ============================================================
INSERT INTO fraud_rules (rule_name, rule_code, description, severity, score_weight) VALUES
('Duplicate Aadhaar Hash', 'FR001', 'Multiple accounts using same Aadhaar', 'CRITICAL', 100),
('Multiple Benefit Enrollment', 'FR002', 'Graduate enrolled in multiple benefit plans simultaneously', 'HIGH', 80),
('Employment While on Benefits', 'FR003', 'EPFO/ESIC record found while claiming benefits', 'HIGH', 90),
('Fake Institution', 'FR004', 'Institution not in approved list', 'HIGH', 70),
('Backdated Graduation', 'FR005', 'Graduation date appears to be backdated', 'MEDIUM', 50),
('Multiple Applications Same Employer', 'FR006', 'More than 5 applications to same employer within 7 days', 'LOW', 20),
('Suspicious Claim Pattern', 'FR007', 'Multiple claims within short duration', 'MEDIUM', 60),
('Profile Mismatch', 'FR008', 'Significant mismatch between documents and profile data', 'MEDIUM', 40),
('Rapid Employment Change', 'FR009', 'Employment records show 3+ jobs in 30 days', 'HIGH', 75),
('Document Hash Mismatch', 'FR010', 'Document fingerprint does not match original', 'CRITICAL', 95);

-- ============================================================
-- SEED: ASSESSMENTS
-- ============================================================
INSERT INTO assessments (assessment_name, category, description, duration_mins, total_marks, pass_marks) VALUES
('General Aptitude Test', 'APTITUDE', 'Tests numerical, verbal and logical reasoning', 60, 100, 40),
('English Communication Skills', 'LANGUAGE', 'Tests written and comprehension English skills', 45, 100, 50),
('Domain Knowledge - IT', 'DOMAIN', 'Core computer science and IT concepts', 60, 100, 50),
('Domain Knowledge - Engineering', 'DOMAIN', 'Core engineering principles and concepts', 60, 100, 50),
('Domain Knowledge - Commerce', 'DOMAIN', 'Accounting, finance and business concepts', 60, 100, 50),
('Personality Assessment', 'PERSONALITY', 'Work style and personality evaluation', 30, 100, 0),
('Digital Literacy Test', 'DIGITAL', 'Basic computer and internet skills', 30, 100, 40);
