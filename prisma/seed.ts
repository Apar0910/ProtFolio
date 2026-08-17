import 'dotenv/config';
import { prisma } from '../src/lib/db';

async function main() {
  console.log('🌱 Starting database seeding...');

  // --------------------------------------------------
  // 1. SEED SYSTEM SETTINGS (Non-destructive)
  // --------------------------------------------------
  console.log('⚙️ Seeding Site Settings...');
  const existingSettings = await prisma.siteSettings.findFirst();
  if (!existingSettings) {
    await prisma.siteSettings.create({
      data: {
        id: 'primary',
        siteName: 'AuRoneX',
        tagline: 'Professional Portfolio & CMS',
        defaultSEO: {
          title: 'AuRoneX',
          description: 'Professional Portfolio and Content Management System',
        },
        contactEmail: 'contact@auronex.com',
        maintenanceMode: false,
      },
    });
    console.log('✓ Site Settings seeded.');
  } else {
    console.log('✓ Site Settings already exist. Preserved.');
  }

  // --------------------------------------------------
  // 2. SEED PROFILE (Non-destructive)
  // --------------------------------------------------
  console.log('👤 Seeding Profile...');
  const existingProfile = await prisma.profile.findFirst();
  if (!existingProfile) {
    await prisma.profile.create({
      data: {
        name: 'Apar Swaroop',
        headline: 'Mechanical Engineering & Product Development',
        shortBio: '',
        longBio: '',
        heroStatement: 'Mechanical Engineering, Product Development, R&D, Technology, AI & Digital Development.',
        location: 'New Delhi, India',
        availability: 'Open to opportunities',
        contactEmail: 'contact@auronex.com',
      },
    });
    console.log('✓ Profile seeded for Apar Swaroop.');
  } else {
    // If the existing profile is the default example one, update it to be clean
    if (existingProfile.name === 'Example Portfolio Owner') {
      await prisma.profile.update({
        where: { id: existingProfile.id },
        data: {
          name: 'Apar Swaroop',
          headline: 'Mechanical Engineering & Product Development',
          shortBio: '',
          longBio: '',
          heroStatement: 'Mechanical Engineering, Product Development, R&D, Technology, AI & Digital Development.',
          contactEmail: 'contact@auronex.com',
        },
      });
      console.log('✓ Default profile updated to Apar Swaroop.');
    } else {
      console.log(`✓ Profile already exists for "${existingProfile.name}". Preserved.`);
    }
  }

  // --------------------------------------------------
  // 3. SEED SOCIAL LINKS (Non-destructive)
  // --------------------------------------------------
  console.log('🌐 Seeding Social Links...');
  const socialCount = await prisma.socialLink.count();
  if (socialCount === 0) {
    await prisma.socialLink.create({
      data: {
        platform: 'GITHUB',
        url: 'https://github.com/aparswaroop',
        username: 'aparswaroop',
        displayOrder: 1,
        enabled: true,
      },
    });
    await prisma.socialLink.create({
      data: {
        platform: 'LINKEDIN',
        url: 'https://linkedin.com/in/apar-swaroop',
        username: 'apar-swaroop',
        displayOrder: 2,
        enabled: true,
      },
    });
    console.log('✓ Default Social Links seeded.');
  } else {
    console.log('✓ Social Links already exist. Preserved.');
  }

  // --------------------------------------------------
  // 4. SEED DEMO/DEVELOPMENT CONTENT (Only if SEED_DEMO=true)
  // --------------------------------------------------
  if (process.env.SEED_DEMO === 'true') {
    console.log('💡 Seeding Demo/Development Content...');
    // We only seed if the tables are empty to avoid duplicates and ensure non-destructiveness
    const projectCount = await prisma.project.count();
    if (projectCount === 0) {
      console.log('📂 Seeding demo projects, skills, lab entries, experiences, services, testimonials...');
      
      const softwareCategory = await prisma.skillCategory.create({
        data: {
          name: 'Software Engineering',
          slug: 'software-engineering',
          description: 'Category tracking web development and systems programming tools.',
          sortOrder: 1,
        },
      });

      const mechanicalCategory = await prisma.skillCategory.create({
        data: {
          name: 'Mechanical Design',
          slug: 'mechanical-design',
          description: 'Category tracking CAD packages and prototyping workflows.',
          sortOrder: 2,
        },
      });

      const nextjsSkill = await prisma.skill.create({
        data: {
          name: 'Next.js',
          slug: 'next-js',
          categoryId: softwareCategory.id,
          level: 'PROFICIENT',
          yearsExperience: 2,
          featured: true,
          sortOrder: 1,
          status: 'PUBLISHED',
        },
      });

      const cadSkill = await prisma.skill.create({
        data: {
          name: 'Autodesk Fusion 360',
          slug: 'fusion-360',
          categoryId: mechanicalCategory.id,
          level: 'EXPERT',
          yearsExperience: 4,
          featured: true,
          sortOrder: 1,
          status: 'PUBLISHED',
        },
      });

      const tsSkill = await prisma.skill.create({
        data: {
          name: 'TypeScript',
          slug: 'typescript',
          categoryId: softwareCategory.id,
          level: 'ADVANCED',
          yearsExperience: 3,
          featured: true,
          sortOrder: 2,
          status: 'PUBLISHED',
        },
      });

      const postgresTech = await prisma.technology.create({
        data: {
          name: 'PostgreSQL',
          slug: 'postgresql',
          category: 'Database',
          description: 'Relational database management system.',
        },
      });

      const solidworksTech = await prisma.technology.create({
        data: {
          name: 'SolidWorks',
          slug: 'solidworks',
          category: 'Mechanical CAD',
          description: 'Parametric modeling software.',
        },
      });

      const threejsTech = await prisma.technology.create({
        data: {
          name: 'Three.js',
          slug: 'three-js',
          category: 'Graphics',
          description: 'WebGL rendering engine.',
        },
      });

      const project1 = await prisma.project.create({
        data: {
          title: 'Quadcopter Prototyping',
          slug: 'quadcopter-prototyping',
          shortDescription: 'Project demonstrating custom carbon fiber frame design and controller programming.',
          fullDescription: 'Detailed description of the quadcopter project. This drone utilized custom micro-controller code, custom power distribution boards, and carbon-fiber elements routed locally in the CAD lab.',
          category: 'Mechanical Engineering',
          date: new Date('2025-06-15'),
          role: 'Lead Designer',
          team: 'Solo Prototyper',
          client: 'Academic Research Lab',
          problem: 'Standard frames lacked torsional rigidity for aggressive stabilization loops.',
          approach: 'Modeled carbon fiber laminate stresses in FEM software and verified structurally via physical test jigs.',
          solution: 'Constructed an integrated chassis saving 45 grams while increasing frame frequency responses.',
          results: 'Improved flight time capability by 12% and reduced high-frequency motor vibration harmonics.',
          status: 'COMPLETED',
          featured: true,
          githubUrl: 'https://github.com/aparswaroop/drone-project',
          contentStatus: 'PUBLISHED',
          technologies: {
            connect: [{ id: solidworksTech.id }],
          },
        },
      });

      const project2 = await prisma.project.create({
        data: {
          title: 'Portfolio Hub',
          slug: 'portfolio-hub',
          shortDescription: 'Project detailing modern digital representation setup.',
          fullDescription: 'Full description of this digital portfolio site. Includes server components, database indexing, and 3D lazy-loaded environments.',
          category: 'Software Engineering',
          date: new Date('2026-08-11'),
          role: 'Full Stack Engineer',
          status: 'IN_PROGRESS',
          featured: true,
          githubUrl: 'https://github.com/aparswaroop/portfolio-hub',
          contentStatus: 'PUBLISHED',
          technologies: {
            connect: [{ id: postgresTech.id }, { id: threejsTech.id }],
          },
        },
      });

      const droneMedia = await prisma.media.create({
        data: {
          url: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80',
          type: 'IMAGE',
          title: 'Drone Chassis Render',
          altText: 'Technical drawing orthographic projections of quadcopter.',
          projects: {
            connect: [{ id: project1.id }],
          },
        },
      });

      await prisma.experience.create({
        data: {
          organization: 'Engineering Solutions Inc.',
          position: 'Junior Mechanical Engineer',
          location: 'New Delhi, India',
          startDate: new Date('2024-01-01'),
          endDate: new Date('2025-05-30'),
          current: false,
          description: 'Role handling CAD modifications, parametric assemblies, and physical testing setups.',
          responsibilities: 'Tasks:\n- Maintained component configurations for high-speed industrial routing machinery.\n- Conducted design optimization runs reducing material cost by 15% without structural degradation.',
          achievements: 'Accomplishment: Successfully migrated local part libraries to unified cloud databases.',
          status: 'PUBLISHED',
          projects: {
            connect: [{ id: project1.id }],
          },
        },
      });

      await prisma.education.create({
        data: {
          institution: 'Institute of Technology',
          degree: 'Bachelor of Technology',
          field: 'Mechanical Engineering',
          startDate: new Date('2020-08-01'),
          endDate: new Date('2024-05-30'),
          grade: 'GPA: 8.9/10',
          description: 'Description covering specializations in structural dynamics, finite element analysis, and embedded control systems.',
        },
      });

      await prisma.certification.create({
        data: {
          name: 'Certified SolidWorks Professional (CSWP)',
          slug: 'cswp',
          issuer: 'Dassault Systèmes',
          issueDate: new Date('2023-11-20'),
          credentialId: 'C-CSWP-12345',
          credentialUrl: 'https://example.com/verify/cswp',
          status: 'PUBLISHED',
        },
      });

      await prisma.achievement.create({
        data: {
          title: 'Robotics Conclave Merit Prize',
          description: 'Prize awarded for autonomous drone obstacle clearance speed.',
          organization: 'National Automation Council',
          date: new Date('2024-10-12'),
          category: 'Robotics competition',
          featured: true,
          status: 'PUBLISHED',
        },
      });

      await prisma.labEntry.create({
        data: {
          title: 'Multi-Material 3D Printing Stresses',
          slug: 'multimaterial-3d-print-stresses',
          type: 'PROTOTYPE',
          description: 'Experiment analyzing layer-shear failures when blending rigid PLA structures with TPU elastomeric joints.',
          hypothesis: 'Flexible PLA-TPU transition interfaces fail faster under tensile cycles due to material crystallization gaps.',
          process: 'Physical testing sequence: printed 10 tensile coupons with varied layer overlaps, loaded in a mechanical testing rig.',
          outcome: 'Determined a 1.2mm gradual overlapping step increases tensile limit strengths by 32%.',
          lessons: 'Direct boundaries create shear planes; interlocking geometric transition regions are crucial.',
          date: new Date('2026-03-04'),
          featured: true,
          status: 'PUBLISHED',
          technologies: {
            connect: [{ id: solidworksTech.id }],
          },
        },
      });

      await prisma.service.create({
        data: {
          name: 'Mechanical Drafting & CAD Design',
          slug: 'mechanical-cad-design',
          description: 'High-fidelity mechanical design offering including assembly preparation, 3D printing setup, and manufacturing layouts.',
          detailedDescription: 'Detailed explanation: providing complete engineering drawings matching ISO/ANSI metrics, and generating structural FEA reports.',
          icon: 'drafting-compass',
          startingPrice: 350.0,
          featured: true,
          availability: 'Booking for Q4',
          status: 'PUBLISHED',
          projects: {
            connect: [{ id: project1.id }],
          },
        },
      });

      await prisma.testimonial.create({
        data: {
          name: 'Research Specialist',
          designation: 'Research Lead',
          organization: 'Prototyping Org',
          quote: 'Attention to tolerances and physical chassis performance during flight runs was exceptional.',
          photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&h=200&q=80',
          projectId: project1.id,
          status: 'PUBLISHED',
        },
      });

      console.log('✓ Demo/Development Content seeded.');
    } else {
      console.log('✓ Database already contains projects. Skipping demo content seeding.');
    }
  }

  console.log('✅ Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  });
