
MERGE INTO USER_ACCOUNT (id, username, password_hash, enabled) KEY(id) VALUES (1,'admin','admin', true);
MERGE INTO USER_ACCOUNT (id, username, password_hash, enabled) KEY(id) VALUES (2,'usuario','usuario', true);
-- DEMO: plain-text passwords for quick start (admin/admin, usuario/usuario). Em produção use BCrypt.
