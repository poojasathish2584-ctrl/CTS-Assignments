SELECT e.title,
       AVG(f.rating) AS avg_rating
FROM events e
JOIN feedback f
ON e.event_id = f.event_id
GROUP BY e.event_id, e.title
ORDER BY avg_rating DESC
LIMIT 1;