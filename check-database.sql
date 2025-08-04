-- Script de vérification de la base de données NextStep Inventory
-- Exécutez ce script pour vérifier l'état de votre base de données

-- 1. Vérifier que les tables existent
SHOW TABLES;

-- 2. Vérifier la structure des tables
DESCRIBE datacenters;
DESCRIBE services;
DESCRIBE platforms;
DESCRIBE equipments;
DESCRIBE users;

-- 3. Vérifier les contraintes de clés étrangères
SELECT 
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
WHERE REFERENCED_TABLE_SCHEMA = 'nextstep_inventory';

-- 4. Compter les enregistrements dans chaque table
SELECT 'datacenters' as table_name, COUNT(*) as count FROM datacenters
UNION ALL
SELECT 'services' as table_name, COUNT(*) as count FROM services
UNION ALL
SELECT 'platforms' as table_name, COUNT(*) as count FROM platforms
UNION ALL
SELECT 'equipments' as table_name, COUNT(*) as count FROM equipments
UNION ALL
SELECT 'users' as table_name, COUNT(*) as count FROM users;

-- 5. Vérifier les relations entre les tables
SELECT 
    'Services par datacenter' as relation,
    d.name as datacenter,
    COUNT(s.id) as services_count
FROM datacenters d
LEFT JOIN services s ON d.id = s.datacenterId
GROUP BY d.id, d.name;

SELECT 
    'Plateformes par service' as relation,
    d.name as datacenter,
    s.name as service,
    COUNT(p.id) as platforms_count
FROM datacenters d
JOIN services s ON d.id = s.datacenterId
LEFT JOIN platforms p ON s.id = p.serviceId
GROUP BY d.id, d.name, s.id, s.name;

SELECT 
    'Équipements par plateforme' as relation,
    d.name as datacenter,
    s.name as service,
    p.name as platform,
    COUNT(e.id) as equipments_count
FROM datacenters d
JOIN services s ON d.id = s.datacenterId
JOIN platforms p ON s.id = p.serviceId
LEFT JOIN equipments e ON p.id = e.platformId
GROUP BY d.id, d.name, s.id, s.name, p.id, p.name;

-- 6. Afficher quelques exemples de données
SELECT 'Exemples de datacenters' as info;
SELECT * FROM datacenters LIMIT 5;

SELECT 'Exemples de services' as info;
SELECT s.*, d.name as datacenter_name 
FROM services s 
JOIN datacenters d ON s.datacenterId = d.id 
LIMIT 5;

SELECT 'Exemples d\'équipements' as info;
SELECT e.*, p.name as platform_name, s.name as service_name, d.name as datacenter_name
FROM equipments e
JOIN platforms p ON e.platformId = p.id
JOIN services s ON p.serviceId = s.id
JOIN datacenters d ON s.datacenterId = d.id
LIMIT 5; 