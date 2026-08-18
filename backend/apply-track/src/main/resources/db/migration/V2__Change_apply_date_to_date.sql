ALTER TABLE tb_job_application
ALTER COLUMN apply_date TYPE DATE
USING apply_date::date;