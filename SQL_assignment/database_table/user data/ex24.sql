SELECT resource_type,
       COUNT(*) AS total_resources
FROM resources
GROUP BY resource_type;