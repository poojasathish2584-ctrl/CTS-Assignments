SELECT registration_date,
       COUNT(*) AS total_users
FROM users
WHERE registration_date >=
CURDATE()-INTERVAL 7 DAY
GROUP BY registration_date;