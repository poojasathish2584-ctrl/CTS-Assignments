SELECT DISTINCT u.full_name
FROM users u
JOIN feedback f
ON u.user_id = f.user_id;