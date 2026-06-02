SELECT e.title,
       e.city,
       e.status,
       COUNT(DISTINCT r.registration_id)
       AS registrations,
       COUNT(DISTINCT s.session_id)
       AS sessions,
       AVG(f.rating)
       AS average_rating
FROM events e
LEFT JOIN registrations r
ON e.event_id = r.event_id
LEFT JOIN sessions s
ON e.event_id = s.event_id
LEFT JOIN feedback f
ON e.event_id = f.event_id
GROUP BY e.event_id,
         e.title,
         e.city,
         e.status;