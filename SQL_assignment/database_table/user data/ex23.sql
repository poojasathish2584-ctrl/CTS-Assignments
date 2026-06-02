SELECT title,
       TIMESTAMPDIFF(HOUR,
                     start_date,
                     end_date)
       AS duration_hours
FROM events;