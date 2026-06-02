SELECT AVG(session_count) AS avg_sessions
FROM
(
    SELECT COUNT(*) AS session_count
    FROM sessions
    GROUP BY event_id
) x;