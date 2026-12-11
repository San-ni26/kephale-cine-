import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Début du seed de la base de données...');

  // 1. Créer les pays
  console.log('📍 Création des pays...');
  const pays = [
    { code: 'CI', codeAlpha3: 'CIV', nom: 'Côte d\'Ivoire', indicatifTel: '+225', devise: 'XOF' },
    { code: 'SN', codeAlpha3: 'SEN', nom: 'Sénégal', indicatifTel: '+221', devise: 'XOF' },
    { code: 'BJ', codeAlpha3: 'BEN', nom: 'Bénin', indicatifTel: '+229', devise: 'XOF' },
    { code: 'TG', codeAlpha3: 'TGO', nom: 'Togo', indicatifTel: '+228', devise: 'XOF' },
    { code: 'GH', codeAlpha3: 'GHA', nom: 'Ghana', indicatifTel: '+233', devise: 'GHS' },
    { code: 'NG', codeAlpha3: 'NGA', nom: 'Nigeria', indicatifTel: '+234', devise: 'NGN' },
    { code: 'CM', codeAlpha3: 'CMR', nom: 'Cameroun', indicatifTel: '+237', devise: 'XAF' },
    { code: 'CD', codeAlpha3: 'COD', nom: 'RD Congo', indicatifTel: '+243', devise: 'CDF' },
    { code: 'MA', codeAlpha3: 'MAR', nom: 'Maroc', indicatifTel: '+212', devise: 'MAD' },
    { code: 'DZ', codeAlpha3: 'DZA', nom: 'Algérie', indicatifTel: '+213', devise: 'DZD' },
    { code: 'EG', codeAlpha3: 'EGY', nom: 'Égypte', indicatifTel: '+20', devise: 'EGP' },
    { code: 'ZA', codeAlpha3: 'ZAF', nom: 'Afrique du Sud', indicatifTel: '+27', devise: 'ZAR' },
    { code: 'KE', codeAlpha3: 'KEN', nom: 'Kenya', indicatifTel: '+254', devise: 'KES' },
    { code: 'ET', codeAlpha3: 'ETH', nom: 'Éthiopie', indicatifTel: '+251', devise: 'ETB' },
  ];

  for (const p of pays) {
    await prisma.pays.upsert({
      where: { code: p.code },
      update: {},
      create: p,
    });
  }

  // 2. Créer les langues
  console.log('🗣️  Création des langues...');
  const langues = [
    { code: 'fr', codeISO3: 'fra', nom: 'Français' },
    { code: 'en', codeISO3: 'eng', nom: 'Anglais' },
    { code: 'ar', codeISO3: 'ara', nom: 'Arabe' },
    { code: 'pt', codeISO3: 'por', nom: 'Portugais' },
    { code: 'sw', codeISO3: 'swa', nom: 'Swahili' },
    { code: 'wo', codeISO3: 'wol', nom: 'Wolof' },
    { code: 'bm', codeISO3: 'bam', nom: 'Bambara' },
    { code: 'ha', codeISO3: 'hau', nom: 'Haoussa' },
    { code: 'yo', codeISO3: 'yor', nom: 'Yoruba' },
    { code: 'ig', codeISO3: 'ibo', nom: 'Igbo' },
  ];

  for (const l of langues) {
    await prisma.langue.upsert({
      where: { code: l.code },
      update: {},
      create: l,
    });
  }

  // 3. Créer les genres
  console.log('🎬 Création des genres...');
  const genres = [
    { nom: 'Drame', slug: 'drama', description: 'Films dramatiques' },
    { nom: 'Comédie', slug: 'comedy', description: 'Films comiques' },
    { nom: 'Action', slug: 'action', description: 'Films d\'action' },
    { nom: 'Thriller', slug: 'thriller', description: 'Films à suspense' },
    { nom: 'Romance', slug: 'romance', description: 'Films romantiques' },
    { nom: 'Documentaire', slug: 'documentary', description: 'Documentaires' },
    { nom: 'Horreur', slug: 'horror', description: 'Films d\'horreur' },
    { nom: 'Science-Fiction', slug: 'scifi', description: 'Science-fiction' },
    { nom: 'Aventure', slug: 'adventure', description: 'Films d\'aventure' },
    { nom: 'Animation', slug: 'animation', description: 'Films d\'animation' },
    { nom: 'Historique', slug: 'historical', description: 'Films historiques' },
    { nom: 'Musical', slug: 'musical', description: 'Films musicaux' },
  ];

  for (const g of genres) {
    await prisma.genre.upsert({
      where: { slug: g.slug },
      update: {},
      create: g,
    });
  }

  // 4. Créer les rôles et permissions
  console.log('🔐 Création des rôles et permissions...');

  // Permissions
  const permissions = [
    { nom: 'Lire utilisateurs', code: 'users.read', module: 'users', description: 'Lire les utilisateurs' },
    { nom: 'Écrire utilisateurs', code: 'users.write', module: 'users', description: 'Créer/modifier les utilisateurs' },
    { nom: 'Supprimer utilisateurs', code: 'users.delete', module: 'users', description: 'Supprimer les utilisateurs' },
    { nom: 'Lire vidéos', code: 'videos.read', module: 'videos', description: 'Lire les vidéos' },
    { nom: 'Écrire vidéos', code: 'videos.write', module: 'videos', description: 'Créer/modifier les vidéos' },
    { nom: 'Supprimer vidéos', code: 'videos.delete', module: 'videos', description: 'Supprimer les vidéos' },
    { nom: 'Lire abonnements', code: 'subscriptions.read', module: 'subscriptions', description: 'Lire les abonnements' },
    { nom: 'Écrire abonnements', code: 'subscriptions.write', module: 'subscriptions', description: 'Gérer les abonnements' },
    { nom: 'Lire transactions', code: 'transactions.read', module: 'transactions', description: 'Lire les transactions' },
    { nom: 'Accès analytics', code: 'analytics.read', module: 'analytics', description: 'Accès aux analytics' },
    { nom: 'Modifier paramètres', code: 'settings.write', module: 'settings', description: 'Modifier les paramètres' },
  ];

  for (const p of permissions) {
    await prisma.permission.upsert({
      where: { code: p.code },
      update: {},
      create: p,
    });
  }

  // Rôles
  const adminRole = await prisma.role.upsert({
    where: { code: 'SUPER_ADMIN' },
    update: {},
    create: {
      nom: 'Super Admin',
      code: 'SUPER_ADMIN',
      description: 'Administrateur système avec tous les droits',
    },
  });

  const createurRole = await prisma.role.upsert({
    where: { code: 'CREATEUR' },
    update: {},
    create: {
      nom: 'Créateur',
      code: 'CREATEUR',
      description: 'Créateur de contenu',
    },
  });

  const spectateurRole = await prisma.role.upsert({
    where: { code: 'SPECTATEUR' },
    update: {},
    create: {
      nom: 'Spectateur',
      code: 'SPECTATEUR',
      description: 'Utilisateur spectateur standard',
    },
  });

  const moderateurRole = await prisma.role.upsert({
    where: { code: 'MODERATEUR' },
    update: {},
    create: {
      nom: 'Modérateur',
      code: 'MODERATEUR',
      description: 'Modérateur de contenu',
    },
  });

  // Associer permissions aux rôles
  const allPermissions = await prisma.permission.findMany();

  // Admin: toutes les permissions
  for (const perm of allPermissions) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: adminRole.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: adminRole.id,
        permissionId: perm.id,
      },
    });
  }

  // Créateur: permissions vidéos
  const videoPerms = allPermissions.filter((p) => p.nom.startsWith('videos.'));
  for (const perm of videoPerms) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: createurRole.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: createurRole.id,
        permissionId: perm.id,
      },
    });
  }

  // 5. Créer les plans d'abonnement
  console.log('💳 Création des plans d\'abonnement...');
  const plans = [
    {
      nom: 'Gratuit',
      code: 'GRATUIT',
      description: 'Accès limité à une sélection de contenus',
      prix: 0,
      devise: 'XOF',
      periode: 'MENSUEL' as any,
      niveauAcces: 'GRATUIT' as any,
      nombreAppareils: 1,
      telechargement: false,
      qualiteMax: 'SD',
      sansPub: false,
      avantages: ['Accès à une sélection limitée', 'Avec publicités'],
      actif: true,
      ordre: 1,
    },
    {
      nom: 'Essentiel',
      code: 'ESSENTIEL',
      description: 'Accès à tout le catalogue en SD et HD',
      prix: 2500,
      devise: 'XOF',
      periode: 'MENSUEL' as any,
      niveauAcces: 'BASIQUE' as any,
      nombreAppareils: 2,
      telechargement: false,
      qualiteMax: 'HD',
      sansPub: true,
      avantages: ['Tout le catalogue', 'Sans publicité', '2 appareils'],
      actif: true,
      ordre: 2,
    },
    {
      nom: 'Premium',
      code: 'PREMIUM',
      description: 'Accès complet avec téléchargements et 4K',
      prix: 5000,
      devise: 'XOF',
      periode: 'MENSUEL' as any,
      niveauAcces: 'PREMIUM' as any,
      nombreAppareils: 4,
      telechargement: true,
      qualiteMax: '4K',
      sansPub: true,
      avantages: ['Tout le catalogue', 'Téléchargements', '4K', '4 appareils'],
      actif: true,
      ordre: 3,
    },
    {
      nom: 'Famille',
      code: 'FAMILLE',
      description: 'Parfait pour toute la famille avec 6 profils',
      prix: 7500,
      devise: 'XOF',
      periode: 'MENSUEL' as any,
      niveauAcces: 'EXCLUSIF' as any,
      nombreAppareils: 6,
      telechargement: true,
      qualiteMax: '4K',
      sansPub: true,
      avantages: ['Tout le catalogue', 'Téléchargements', '4K', '6 appareils', '6 profils'],
      actif: true,
      ordre: 4,
    },
  ];

  for (const plan of plans) {
    await prisma.planAbonnement.upsert({
      where: { code: plan.code },
      update: {},
      create: plan,
    });
  }

  // 6. Créer un utilisateur admin
  console.log('👤 Création de l\'utilisateur admin...');
  const motDePasse = await bcrypt.hash('admin123', 10);

  const paysCI = await prisma.pays.findUnique({ where: { code: 'CI' } });

  const adminUser = await prisma.utilisateur.upsert({
    where: { email: 'admin@kephale.com' },
    update: {},
    create: {
      email: 'admin@kephale.com',
      motDePasse,
      prenom: 'Admin',
      nom: 'KÉPHALÉ',
      paysId: paysCI!.id,
      emailVerifie: true,
    },
  });

  // Associer le rôle admin
  await prisma.utilisateurRole.upsert({
    where: {
      utilisateurId_roleId: {
        utilisateurId: adminUser.id,
        roleId: adminRole.id,
      },
    },
    update: {},
    create: {
      utilisateurId: adminUser.id,
      roleId: adminRole.id,
    },
  });

  // 7. Créer un utilisateur test
  console.log('👤 Création d\'un utilisateur test...');
  const testMotDePasse = await bcrypt.hash('test123', 10);

  const testUser = await prisma.utilisateur.upsert({
    where: { email: 'test@kephale.com' },
    update: {},
    create: {
      email: 'test@kephale.com',
      motDePasse: testMotDePasse,
      prenom: 'Test',
      nom: 'User',
      paysId: paysCI!.id,
      emailVerifie: true,
    },
  });

  await prisma.utilisateurRole.upsert({
    where: {
      utilisateurId_roleId: {
        utilisateurId: testUser.id,
        roleId: spectateurRole.id,
      },
    },
    update: {},
    create: {
      utilisateurId: testUser.id,
      roleId: spectateurRole.id,
    },
  });

  console.log('✅ Seed terminé avec succès !');
  console.log('\n📝 Utilisateurs créés:');
  console.log('  - admin@kephale.com / admin123 (Admin)');
  console.log('  - test@kephale.com / test123 (Spectateur)');
  console.log(`\n📊 Statistiques:`);
  console.log(`  - ${pays.length} pays`);
  console.log(`  - ${langues.length} langues`);
  console.log(`  - ${genres.length} genres`);
  console.log(`  - ${permissions.length} permissions`);
  console.log(`  - 4 rôles`);
  console.log(`  - ${plans.length} plans d'abonnement`);
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
