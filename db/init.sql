-- CREATE DATABASE pinarik;

DROP TABLE IF EXISTS users CASCADE;
-- DROP TABLE IF EXISTS tasks CASCADE;
-- DROP TABLE IF EXISTS user_tasks CASCADE;
-- DROP TABLE IF EXISTS user_balance CASCADE;
-- DROP TABLE IF EXISTS reward_transactions CASCADE;
DROP TABLE IF EXISTS roles CASCADE;
DROP TABLE IF EXISTS user_roles CASCADE;
DROP TABLE IF EXISTS permissions CASCADE;
DROP TABLE IF EXISTS role_permissions CASCADE;
DROP TABLE IF EXISTS refresh_tokens CASCADE;
-- DROP TABLE IF EXISTS products CASCADE;
-- DROP TABLE IF EXISTS buy_transactions CASCADE;

-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --

CREATE TABLE users
(
    id            UUID PRIMARY KEY DEFAULT uuidv7(),
    email         TEXT NOT NULL UNIQUE,
    password      TEXT   NOT NULL,
    created_at    TIMESTAMPTZ      DEFAULT NOW(),
    last_login_at TIMESTAMPTZ,
    deleted_at    TIMESTAMPTZ
);
COMMENT ON TABLE users IS 'Stores user identity, credentials, and profile data';
COMMENT ON COLUMN users.deleted_at IS 'If set, account is anonymized and inaccessible';

-- Optimizes: SELECT * FROM users WHERE deleted_at IS NULL (Logical check)
CREATE INDEX idx_users_deleted_at ON users (deleted_at);

/*
INSERT INTO users(email, password)
VALUES ('papa@pinaric.com', 'papa'),
       ('miroslav@pinaric.com', 'miroslav'),
       ('emilia@pinaric.com', 'emilia');
  */

-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --

CREATE TABLE roles
(
    id   SMALLSERIAL PRIMARY KEY,
    name TEXT UNIQUE NOT NULL
);

INSERT INTO roles(name)
VALUES ('admin'),
       ('moderator'),
       ('user');

CREATE TABLE user_roles
(
    user_id UUID REFERENCES users (id) ON DELETE CASCADE,
    role_id SMALLINT REFERENCES roles (id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --

CREATE TABLE permissions
(
    id   SMALLSERIAL PRIMARY KEY,
    name TEXT UNIQUE NOT NULL
);

INSERT INTO permissions(name)
VALUES ('users.read'),
       ('users.create'),
       ('users.update');

-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --

CREATE TABLE role_permissions
(
    role_id       SMALLINT REFERENCES roles (id) ON DELETE CASCADE,
    permission_id SMALLINT REFERENCES permissions (id) ON DELETE CASCADE,
    PRIMARY KEY (role_id, permission_id)
);

-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --

CREATE TABLE refresh_tokens
(
    id          UUID PRIMARY KEY DEFAULT uuidv7(),
    user_id     UUID REFERENCES users (id) ON DELETE CASCADE,
    token_hash  TEXT NOT NULL,
    device_info JSONB,
    ip_address  TEXT,
    expires_at  TIMESTAMPTZ NOT NULL,
    created_at  TIMESTAMPTZ DEFAULT NOW(),
    revoked_at  TIMESTAMPTZ
)

-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --

/*
CREATE TABLE tasks
(
    id            SMALLSERIAL PRIMARY KEY,
    title         TEXT NOT NULL,
    description   TEXT,
    reward_points INT  NOT NULL,
    is_active     BOOLEAN DEFAULT true
);
*/
/*
CREATE TABLE user_tasks
(
    user_id      SMALLINT REFERENCES users (id) ON DELETE CASCADE,
    task_id      SMALLINT REFERENCES tasks (id) ON DELETE CASCADE,

    completed_at TIMESTAMP,
    status       TEXT DEFAULT 'pending',

    PRIMARY KEY (user_id, task_id)
);
*/
/*
CREATE TABLE user_balance
(
    user_id    SMALLINT PRIMARY KEY REFERENCES users (id) ON DELETE CASCADE,
    balance    INT NOT NULL DEFAULT 0,
    updated_at TIMESTAMP    DEFAULT now()
);
*/
/*
CREATE TABLE reward_transactions
(
    id         SMALLSERIAL PRIMARY KEY,
    user_id    SMALLINT REFERENCES users (id),
    amount     INT NOT NULL,
    reason     TEXT,
    created_at TIMESTAMP DEFAULT now()
);
 */


/*
CREATE TABLE products
(
    id          SMALLSERIAL PRIMARY KEY,
    name        TEXT NOT NULL,
    description TEXT,
    price       INT  NOT NULL CHECK (price >= 0),
    is_active   BOOLEAN   DEFAULT true,
    created_at  TIMESTAMP DEFAULT now()
);
*/
/*
CREATE TABLE buy_transactions
(
    id         SMALLSERIAL PRIMARY KEY,
    user_id    SMALLINT REFERENCES users (id),
    product_id SMALLINT REFERENCES products (id),
    price      INT NOT NULL,
    quantity   INT       DEFAULT 1,
    created_at TIMESTAMP DEFAULT now()
);
*/