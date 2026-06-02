SELECT *
FROM users
WHERE user_id NOT IN
(
    SELECT DISTINCT user_id
    FROM registrations
    WHERE registration_date >=
    CURDATE() - INTERVAL 90 DAY
);