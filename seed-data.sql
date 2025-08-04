-- Script pour remplir la base de données NextStep Inventory
-- Exécutez ce script dans votre base de données MySQL

-- Nettoyer les tables existantes (optionnel - décommentez si nécessaire)
-- DELETE FROM equipments;
-- DELETE FROM platforms;
-- DELETE FROM services;
-- DELETE FROM datacenters;
-- DELETE FROM users;

-- 1. Insérer les datacenters
INSERT INTO datacenters (name, location, createdAt, updatedAt) VALUES
('DX', 'DataXion Center', NOW(), NOW()),
('EO', 'Enterprise Operations', NOW(), NOW()),
('TT', 'Technical Tower', NOW(), NOW());

-- Vérifier que les datacenters ont été créés
SELECT 'Datacenters créés' as status, COUNT(*) as count FROM datacenters;

-- 2. Insérer les services par datacenter (après avoir vérifié que les datacenters existent)
INSERT INTO services (name, description, datacenterId, createdAt, updatedAt) VALUES
-- Services pour DX (datacenterId = 1)
('VMware', 'Virtualisation VMware ESXi', 1, NOW(), NOW()),
('OLVM', 'Oracle Linux Virtualization Manager', 1, NOW(), NOW()),

-- Services pour EO (datacenterId = 2)
('VMware', 'Virtualisation VMware ESXi', 2, NOW(), NOW()),
('OLVM', 'Oracle Linux Virtualization Manager', 2, NOW(), NOW()),

-- Services pour TT (datacenterId = 3)
('VMware', 'Virtualisation VMware ESXi', 3, NOW(), NOW()),
('OLVM', 'Oracle Linux Virtualization Manager', 3, NOW(), NOW());

-- Vérifier que les services ont été créés
SELECT 'Services créés' as status, COUNT(*) as count FROM services;

-- 3. Insérer les plateformes par service (après avoir vérifié que les services existent)
INSERT INTO platforms (name, description, serviceId, createdAt, updatedAt) VALUES
-- Plateformes VMware (serviceId = 1, 3, 5)
('DX-VMware-Cluster', 'Cluster VMware DX', 1, NOW(), NOW()),
('EO-VMware-Cluster', 'Cluster VMware EO', 3, NOW(), NOW()),
('TT-VMware-Cluster', 'Cluster VMware TT', 5, NOW(), NOW()),

-- Plateformes OLVM (serviceId = 2, 4, 6)
('DX-OLVM-Cluster', 'Cluster OLVM DX', 2, NOW(), NOW()),
('EO-OLVM-Cluster', 'Cluster OLVM EO', 4, NOW(), NOW()),
('TT-OLVM-Cluster', 'Cluster OLVM TT', 6, NOW(), NOW());

-- Vérifier que les plateformes ont été créées
SELECT 'Plateformes créées' as status, COUNT(*) as count FROM platforms;

-- 4. Insérer les équipements par plateforme (après avoir vérifié que les plateformes existent)
INSERT INTO equipments (name, model, cpu, ram, ipAddress, serialNumber, platformId, createdAt, updatedAt) VALUES
-- Équipements VMware DX (platformId = 1)
('DX-VM-Web-01', 'VMware ESXi', '4 vCPU', '8 GB', '192.168.1.10', 'DX-VM001', 1, NOW(), NOW()),
('DX-VM-DB-01', 'VMware ESXi', '8 vCPU', '16 GB', '192.168.1.11', 'DX-VM002', 1, NOW(), NOW()),
('DX-VM-App-01', 'VMware ESXi', '2 vCPU', '4 GB', '192.168.1.12', 'DX-VM003', 1, NOW(), NOW()),

-- Équipements OLVM DX (platformId = 4)
('DX-OLVM-Web-01', 'OLVM KVM', '4 vCPU', '8 GB', '192.168.2.10', 'DX-OL001', 4, NOW(), NOW()),
('DX-KVM-DB-01', 'OLVM KVM', '6 vCPU', '12 GB', '192.168.2.11', 'DX-KVM001', 4, NOW(), NOW()),

-- Équipements VMware EO (platformId = 2)
('EO-VM-Web-01', 'VMware ESXi', '6 vCPU', '12 GB', '192.168.3.10', 'EO-VM001', 2, NOW(), NOW()),
('EO-VM-DB-01', 'VMware ESXi', '12 vCPU', '24 GB', '192.168.3.11', 'EO-VM002', 2, NOW(), NOW()),
('EO-VM-App-01', 'VMware ESXi', '4 vCPU', '8 GB', '192.168.3.12', 'EO-VM003', 2, NOW(), NOW()),
('EO-VM-Backup-01', 'VMware ESXi', '8 vCPU', '16 GB', '192.168.3.13', 'EO-VM004', 2, NOW(), NOW()),

-- Équipements OLVM EO (platformId = 5)
('EO-OLVM-Web-01', 'OLVM KVM', '4 vCPU', '8 GB', '192.168.4.10', 'EO-OL001', 5, NOW(), NOW()),
('EO-KVM-DB-01', 'OLVM KVM', '8 vCPU', '16 GB', '192.168.4.11', 'EO-KVM001', 5, NOW(), NOW()),
('EO-OLVM-App-01', 'OLVM KVM', '2 vCPU', '4 GB', '192.168.4.12', 'EO-OL002', 5, NOW(), NOW()),

-- Équipements VMware TT (platformId = 3)
('TT-VM-Web-01', 'VMware ESXi', '2 vCPU', '4 GB', '192.168.5.10', 'TT-VM001', 3, NOW(), NOW()),
('TT-VM-DB-01', 'VMware ESXi', '4 vCPU', '8 GB', '192.168.5.11', 'TT-VM002', 3, NOW(), NOW()),

-- Équipements OLVM TT (platformId = 6)
('TT-OLVM-Web-01', 'OLVM KVM', '2 vCPU', '4 GB', '192.168.6.10', 'TT-OL001', 6, NOW(), NOW()),
('TT-KVM-DB-01', 'OLVM KVM', '4 vCPU', '8 GB', '192.168.6.11', 'TT-KVM001', 6, NOW(), NOW()),
('TT-OLVM-App-01', 'OLVM KVM', '1 vCPU', '2 GB', '192.168.6.12', 'TT-OL002', 6, NOW(), NOW());

-- Vérifier que les équipements ont été créés
SELECT 'Équipements créés' as status, COUNT(*) as count FROM equipments;

-- 5. Insérer un utilisateur de test
INSERT INTO users (name, email, password, createdAt, updatedAt) VALUES
('Admin', 'admin@nextstep.com', '$2b$10$rQZ9K8mN2pL1vX3cF5gH7jK9mN2pL1vX3cF5gH7jK9mN2pL1vX3cF5gH7', NOW(), NOW());

-- Vérifier que l'utilisateur a été créé
SELECT 'Utilisateur créé' as status, COUNT(*) as count FROM users;

-- Résumé final
SELECT 
    'Résumé' as type,
    (SELECT COUNT(*) FROM datacenters) as datacenters,
    (SELECT COUNT(*) FROM services) as services,
    (SELECT COUNT(*) FROM platforms) as platforms,
    (SELECT COUNT(*) FROM equipments) as equipments,
    (SELECT COUNT(*) FROM users) as users; 