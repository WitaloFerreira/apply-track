CREATE TABLE tb_user(
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITHOUT TIME ZONE
);

CREATE TABLE tb_job_application(
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES tb_user(id),
    company_name VARCHAR(255) NOT NULL,
    job_title VARCHAR(255) NOT NULL,
    job_url VARCHAR(255),
    status VARCHAR(50) NOT NULL,
    apply_date TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    created_at TIMESTAMP WITHOUT TIME ZONE,
    updated_at TIMESTAMP WITHOUT TIME ZONE
);

CREATE TABLE tb_history(
    id BIGSERIAL PRIMARY KEY,
    job_id BIGINT NOT NULL REFERENCES tb_job_application(id),
    previous_status VARCHAR(50),
    next_status VARCHAR(50),
    changed_at TIMESTAMP WITHOUT TIME ZONE,
    notes VARCHAR(500)
);