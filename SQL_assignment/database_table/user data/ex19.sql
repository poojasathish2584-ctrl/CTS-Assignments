SELECT u.full_name,
       COUNT(e.event_id) AS total_events
FROM users u
LEFT JOIN events e
ON u.user_id = e.organizer_id
GROUP BY u.user_id, u.full_name;