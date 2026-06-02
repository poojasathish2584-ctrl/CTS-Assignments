SELECT e.title,
       u.full_name AS organizer
FROM events e
JOIN users u
ON e.organizer_id = u.user_id;