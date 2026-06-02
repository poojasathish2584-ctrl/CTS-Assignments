SELECT e.title,
       COUNT(r.resource_id)
       AS total_resources
FROM events e
LEFT JOIN resources r
ON e.event_id = r.event_id
GROUP BY e.event_id,
         e.title;