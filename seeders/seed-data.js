const bcrypt = require('bcrypt');
const { Datacenter, Service, Platform, Equipment, User } = require('../models');

async function seedData() {
  try {
    console.log('🌱 Début du seeding de la base de données...');

    // 1. Créer les datacenters
    const datacenters = await Datacenter.bulkCreate([
      { name: 'DX', location: 'DataXion Center' },
      { name: 'EO', location: 'Enterprise Operations' },
      { name: 'TT', location: 'Technical Tower' }
    ]);
    console.log('✅ Datacenters créés');

    // 2. Créer les services par datacenter
    const services = await Service.bulkCreate([
      // Services pour DX
      { name: 'VMware', description: 'Virtualisation VMware ESXi', datacenterId: 1 },
      { name: 'OLVM', description: 'Oracle Linux Virtualization Manager', datacenterId: 1 },
      
      // Services pour EO
      { name: 'VMware', description: 'Virtualisation VMware ESXi', datacenterId: 2 },
      { name: 'OLVM', description: 'Oracle Linux Virtualization Manager', datacenterId: 2 },
      
      // Services pour TT
      { name: 'VMware', description: 'Virtualisation VMware ESXi', datacenterId: 3 },
      { name: 'OLVM', description: 'Oracle Linux Virtualization Manager', datacenterId: 3 }
    ]);
    console.log('✅ Services créés');

    // 3. Créer les plateformes par service
    const platforms = await Platform.bulkCreate([
      // Plateformes VMware
      { name: 'DX-VMware-Cluster', description: 'Cluster VMware DX', serviceId: 1 },
      { name: 'EO-VMware-Cluster', description: 'Cluster VMware EO', serviceId: 3 },
      { name: 'TT-VMware-Cluster', description: 'Cluster VMware TT', serviceId: 5 },
      
      // Plateformes OLVM
      { name: 'DX-OLVM-Cluster', description: 'Cluster OLVM DX', serviceId: 2 },
      { name: 'EO-OLVM-Cluster', description: 'Cluster OLVM EO', serviceId: 4 },
      { name: 'TT-OLVM-Cluster', description: 'Cluster OLVM TT', serviceId: 6 }
    ]);
    console.log('✅ Plateformes créées');

    // 4. Créer les équipements par plateforme
    const equipments = await Equipment.bulkCreate([
      // Équipements VMware DX
      { name: 'DX-VM-Web-01', model: 'VMware ESXi', cpu: '4 vCPU', ram: '8 GB', ipAddress: '192.168.1.10', serialNumber: 'DX-VM001', platformId: 1 },
      { name: 'DX-VM-DB-01', model: 'VMware ESXi', cpu: '8 vCPU', ram: '16 GB', ipAddress: '192.168.1.11', serialNumber: 'DX-VM002', platformId: 1 },
      { name: 'DX-VM-App-01', model: 'VMware ESXi', cpu: '2 vCPU', ram: '4 GB', ipAddress: '192.168.1.12', serialNumber: 'DX-VM003', platformId: 1 },
      
      // Équipements OLVM DX
      { name: 'DX-OLVM-Web-01', model: 'OLVM KVM', cpu: '4 vCPU', ram: '8 GB', ipAddress: '192.168.2.10', serialNumber: 'DX-OL001', platformId: 4 },
      { name: 'DX-KVM-DB-01', model: 'OLVM KVM', cpu: '6 vCPU', ram: '12 GB', ipAddress: '192.168.2.11', serialNumber: 'DX-KVM001', platformId: 4 },
      
      // Équipements VMware EO
      { name: 'EO-VM-Web-01', model: 'VMware ESXi', cpu: '6 vCPU', ram: '12 GB', ipAddress: '192.168.3.10', serialNumber: 'EO-VM001', platformId: 2 },
      { name: 'EO-VM-DB-01', model: 'VMware ESXi', cpu: '12 vCPU', ram: '24 GB', ipAddress: '192.168.3.11', serialNumber: 'EO-VM002', platformId: 2 },
      { name: 'EO-VM-App-01', model: 'VMware ESXi', cpu: '4 vCPU', ram: '8 GB', ipAddress: '192.168.3.12', serialNumber: 'EO-VM003', platformId: 2 },
      { name: 'EO-VM-Backup-01', model: 'VMware ESXi', cpu: '8 vCPU', ram: '16 GB', ipAddress: '192.168.3.13', serialNumber: 'EO-VM004', platformId: 2 },
      
      // Équipements OLVM EO
      { name: 'EO-OLVM-Web-01', model: 'OLVM KVM', cpu: '4 vCPU', ram: '8 GB', ipAddress: '192.168.4.10', serialNumber: 'EO-OL001', platformId: 5 },
      { name: 'EO-KVM-DB-01', model: 'OLVM KVM', cpu: '8 vCPU', ram: '16 GB', ipAddress: '192.168.4.11', serialNumber: 'EO-KVM001', platformId: 5 },
      { name: 'EO-OLVM-App-01', model: 'OLVM KVM', cpu: '2 vCPU', ram: '4 GB', ipAddress: '192.168.4.12', serialNumber: 'EO-OL002', platformId: 5 },
      
      // Équipements VMware TT
      { name: 'TT-VM-Web-01', model: 'VMware ESXi', cpu: '2 vCPU', ram: '4 GB', ipAddress: '192.168.5.10', serialNumber: 'TT-VM001', platformId: 3 },
      { name: 'TT-VM-DB-01', model: 'VMware ESXi', cpu: '4 vCPU', ram: '8 GB', ipAddress: '192.168.5.11', serialNumber: 'TT-VM002', platformId: 3 },
      
      // Équipements OLVM TT
      { name: 'TT-OLVM-Web-01', model: 'OLVM KVM', cpu: '2 vCPU', ram: '4 GB', ipAddress: '192.168.6.10', serialNumber: 'TT-OL001', platformId: 6 },
      { name: 'TT-KVM-DB-01', model: 'OLVM KVM', cpu: '4 vCPU', ram: '8 GB', ipAddress: '192.168.6.11', serialNumber: 'TT-KVM001', platformId: 6 },
      { name: 'TT-OLVM-App-01', model: 'OLVM KVM', cpu: '1 vCPU', ram: '2 GB', ipAddress: '192.168.6.12', serialNumber: 'TT-OL002', platformId: 6 }
    ]);
    console.log('✅ Équipements créés');

    // 5. Créer un utilisateur de test
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const user = await User.create({
      name: 'Admin',
      email: 'admin@nextstep.com',
      password: hashedPassword
    });
    console.log('✅ Utilisateur admin créé');

    console.log('🎉 Seeding terminé avec succès !');
    console.log('📊 Résumé :');
    console.log(`   - ${datacenters.length} datacenters`);
    console.log(`   - ${services.length} services`);
    console.log(`   - ${platforms.length} plateformes`);
    console.log(`   - ${equipments.length} équipements`);
    console.log(`   - ${user ? 1 : 0} utilisateur`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors du seeding :', error);
    process.exit(1);
  }
}

// Exécuter le seeding
seedData(); 