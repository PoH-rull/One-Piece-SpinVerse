import {
  allDevilFruits,
  allWeapons,
  allLocations,
  allFightingStyles,
  allCrewRoles,
  allAllegiances,
  validateAllOnePieceData,
  searchOnePieceContent,
  getContentByRarity,
  databaseStats
} from '../index';
import { RarityTier } from '../../types/core';

describe('One Piece Database', () => {
  describe('Database Completeness', () => {
    test('should have Devil Fruits of all types', () => {
      const types = ['Paramecia', 'Zoan', 'Ancient Zoan', 'Mythical Zoan', 'Logia'];
      
      types.forEach(type => {
        const fruitsOfType = allDevilFruits.filter(df => df.type === type);
        expect(fruitsOfType.length).toBeGreaterThan(0);
      });
    });

    test('should have weapons of all grades', () => {
      const grades = ['Normal', 'Skillful', 'Great', 'Supreme'];
      
      grades.forEach(grade => {
        const weaponsOfGrade = allWeapons.filter(w => w.grade === grade);
        expect(weaponsOfGrade.length).toBeGreaterThan(0);
      });
    });

    test('should have locations in all major seas', () => {
      const seas = ['East Blue', 'West Blue', 'North Blue', 'South Blue', 'Grand Line Paradise', 'New World'];
      
      seas.forEach(sea => {
        const locationsInSea = allLocations.filter(l => l.sea === sea);
        expect(locationsInSea.length).toBeGreaterThan(0);
      });
    });

    test('should have fighting styles in major categories', () => {
      const categories = ['Martial Arts', 'Swordsmanship', 'Marksmanship'];
      
      categories.forEach(category => {
        const stylesInCategory = allFightingStyles.filter(fs => fs.category === category);
        expect(stylesInCategory.length).toBeGreaterThan(0);
      });
    });

    test('should have crew roles in all categories', () => {
      const categories = ['Leadership', 'Combat', 'Navigation', 'Support', 'Specialist', 'Entertainment'];
      
      categories.forEach(category => {
        const rolesInCategory = allCrewRoles.filter(cr => cr.category === category);
        expect(rolesInCategory.length).toBeGreaterThan(0);
      });
    });

    test('should have major allegiance types', () => {
      const categories = ['Pirate', 'Marine', 'Revolutionary'];
      
      categories.forEach(category => {
        const allegiancesInCategory = allAllegiances.filter(a => a.category === category);
        expect(allegiancesInCategory.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Data Validation', () => {
    test('should validate all One Piece data successfully', () => {
      const validation = validateAllOnePieceData();
      
      expect(validation.isValid).toBe(true);
      expect(validation.results.devilFruits).toBe(true);
      expect(validation.results.weapons).toBe(true);
      expect(validation.results.locations).toBe(true);
      expect(validation.results.fightingStyles).toBe(true);
      expect(validation.results.crewRoles).toBe(true);
      expect(validation.results.allegiances).toBe(true);
    });

    test('should have accurate database statistics', () => {
      expect(databaseStats.devilFruits).toBe(allDevilFruits.length);
      expect(databaseStats.weapons).toBe(allWeapons.length);
      expect(databaseStats.locations).toBe(allLocations.length);
      expect(databaseStats.fightingStyles).toBe(allFightingStyles.length);
      expect(databaseStats.crewRoles).toBe(allCrewRoles.length);
      expect(databaseStats.allegiances).toBe(allAllegiances.length);
      
      const expectedTotal = allDevilFruits.length + allWeapons.length + allLocations.length + 
                           allFightingStyles.length + allCrewRoles.length + allAllegiances.length;
      expect(databaseStats.total).toBe(expectedTotal);
    });
  });

  describe('Devil Fruits Database', () => {
    test('should have proper Devil Fruit structure', () => {
      allDevilFruits.forEach(df => {
        expect(df).toHaveProperty('id');
        expect(df).toHaveProperty('name');
        expect(df).toHaveProperty('type');
        expect(df).toHaveProperty('rarity');
        expect(df).toHaveProperty('ability');
        expect(df).toHaveProperty('description');
        expect(df).toHaveProperty('powerLevel');
        
        expect(typeof df.id).toBe('string');
        expect(typeof df.name).toBe('string');
        expect(['Paramecia', 'Zoan', 'Ancient Zoan', 'Mythical Zoan', 'Logia']).toContain(df.type);
        expect(Object.values(RarityTier)).toContain(df.rarity);
        expect(typeof df.powerLevel).toBe('number');
        expect(df.powerLevel).toBeGreaterThan(0);
      });
    });

    test('should have Logia fruits with high power levels', () => {
      const logiaFruits = allDevilFruits.filter(df => df.type === 'Logia');
      
      logiaFruits.forEach(logia => {
        expect(logia.powerLevel).toBeGreaterThanOrEqual(18);
        expect([RarityTier.VERY_RARE, RarityTier.EPIC, RarityTier.LEGENDARY, RarityTier.MYTHIC])
          .toContain(logia.rarity);
      });
    });

    test('should have Mythical Zoan fruits with highest rarities', () => {
      const mythicalZoans = allDevilFruits.filter(df => df.type === 'Mythical Zoan');
      
      mythicalZoans.forEach(mythical => {
        expect([RarityTier.LEGENDARY, RarityTier.MYTHIC]).toContain(mythical.rarity);
        expect(mythical.powerLevel).toBeGreaterThanOrEqual(25);
      });
    });
  });

  describe('Weapons Database', () => {
    test('should have proper weapon structure', () => {
      allWeapons.forEach(weapon => {
        expect(weapon).toHaveProperty('id');
        expect(weapon).toHaveProperty('name');
        expect(weapon).toHaveProperty('type');
        expect(weapon).toHaveProperty('grade');
        expect(weapon).toHaveProperty('rarity');
        expect(weapon).toHaveProperty('description');
        expect(weapon).toHaveProperty('powerLevel');
        
        expect(typeof weapon.powerLevel).toBe('number');
        expect(weapon.powerLevel).toBeGreaterThan(0);
      });
    });

    test('should have Supreme Grade weapons with highest power', () => {
      const supremeWeapons = allWeapons.filter(w => w.grade === 'Supreme');
      
      supremeWeapons.forEach(supreme => {
        expect(supreme.powerLevel).toBeGreaterThanOrEqual(30);
        expect([RarityTier.LEGENDARY, RarityTier.MYTHIC]).toContain(supreme.rarity);
      });
    });

    test('should have proper power scaling by grade', () => {
      const normalWeapons = allWeapons.filter(w => w.grade === 'Normal');
      const skillfulWeapons = allWeapons.filter(w => w.grade === 'Skillful');
      const greatWeapons = allWeapons.filter(w => w.grade === 'Great');
      const supremeWeapons = allWeapons.filter(w => w.grade === 'Supreme');

      if (normalWeapons.length > 0 && skillfulWeapons.length > 0) {
        const avgNormal = normalWeapons.reduce((sum, w) => sum + w.powerLevel, 0) / normalWeapons.length;
        const avgSkillful = skillfulWeapons.reduce((sum, w) => sum + w.powerLevel, 0) / skillfulWeapons.length;
        expect(avgSkillful).toBeGreaterThan(avgNormal);
      }

      if (skillfulWeapons.length > 0 && greatWeapons.length > 0) {
        const avgSkillful = skillfulWeapons.reduce((sum, w) => sum + w.powerLevel, 0) / skillfulWeapons.length;
        const avgGreat = greatWeapons.reduce((sum, w) => sum + w.powerLevel, 0) / greatWeapons.length;
        expect(avgGreat).toBeGreaterThan(avgSkillful);
      }

      if (greatWeapons.length > 0 && supremeWeapons.length > 0) {
        const avgGreat = greatWeapons.reduce((sum, w) => sum + w.powerLevel, 0) / greatWeapons.length;
        const avgSupreme = supremeWeapons.reduce((sum, w) => sum + w.powerLevel, 0) / supremeWeapons.length;
        expect(avgSupreme).toBeGreaterThan(avgGreat);
      }
    });
  });

  describe('Locations Database', () => {
    test('should have proper location structure', () => {
      allLocations.forEach(location => {
        expect(location).toHaveProperty('id');
        expect(location).toHaveProperty('name');
        expect(location).toHaveProperty('sea');
        expect(location).toHaveProperty('type');
        expect(location).toHaveProperty('rarity');
        expect(location).toHaveProperty('description');
        expect(location).toHaveProperty('dangerLevel');
        
        expect(typeof location.dangerLevel).toBe('number');
        expect(location.dangerLevel).toBeGreaterThanOrEqual(1);
        expect(location.dangerLevel).toBeLessThanOrEqual(10);
      });
    });

    test('should have New World locations with higher danger levels', () => {
      const newWorldLocations = allLocations.filter(l => l.sea === 'New World');
      const eastBlueLocations = allLocations.filter(l => l.sea === 'East Blue');

      if (newWorldLocations.length > 0 && eastBlueLocations.length > 0) {
        const avgNewWorld = newWorldLocations.reduce((sum, l) => sum + l.dangerLevel, 0) / newWorldLocations.length;
        const avgEastBlue = eastBlueLocations.reduce((sum, l) => sum + l.dangerLevel, 0) / eastBlueLocations.length;
        
        expect(avgNewWorld).toBeGreaterThan(avgEastBlue);
      }
    });

    test('should have special locations with high rarity', () => {
      const specialLocations = allLocations.filter(l => l.type === 'Special');
      
      specialLocations.forEach(special => {
        expect([RarityTier.EPIC, RarityTier.LEGENDARY, RarityTier.MYTHIC]).toContain(special.rarity);
      });
    });
  });

  describe('Fighting Styles Database', () => {
    test('should have proper fighting style structure', () => {
      allFightingStyles.forEach(style => {
        expect(style).toHaveProperty('id');
        expect(style).toHaveProperty('name');
        expect(style).toHaveProperty('category');
        expect(style).toHaveProperty('rarity');
        expect(style).toHaveProperty('description');
        expect(style).toHaveProperty('origin');
        expect(style).toHaveProperty('powerLevel');
        
        expect(typeof style.powerLevel).toBe('number');
        expect(style.powerLevel).toBeGreaterThan(0);
      });
    });

    test('should have Haki styles with high power levels', () => {
      const hakiStyles = allFightingStyles.filter(fs => fs.category === 'Haki');
      
      hakiStyles.forEach(haki => {
        expect(haki.powerLevel).toBeGreaterThanOrEqual(25);
        expect([RarityTier.LEGENDARY, RarityTier.MYTHIC]).toContain(haki.rarity);
      });
    });
  });

  describe('Search Functionality', () => {
    test('should search across all databases', () => {
      const results = searchOnePieceContent('Monkey D. Luffy');
      
      expect(results).toHaveProperty('devilFruits');
      expect(results).toHaveProperty('weapons');
      expect(results).toHaveProperty('locations');
      expect(results).toHaveProperty('fightingStyles');
      expect(results).toHaveProperty('crewRoles');
      expect(results).toHaveProperty('allegiances');
      
      // Should find Gomu Gomu no Mi and Straw Hat Pirates
      expect(results.devilFruits.length).toBeGreaterThan(0);
      expect(results.allegiances.length).toBeGreaterThan(0);
    });

    test('should find content by rarity', () => {
      const mythicContent = getContentByRarity(RarityTier.MYTHIC);
      
      expect(mythicContent.devilFruits.length).toBeGreaterThan(0);
      expect(mythicContent.weapons.length).toBeGreaterThan(0);
      expect(mythicContent.locations.length).toBeGreaterThan(0);
      
      // Verify all returned items are actually mythic
      mythicContent.devilFruits.forEach(df => {
        expect(df.rarity).toBe(RarityTier.MYTHIC);
      });
      mythicContent.weapons.forEach(w => {
        expect(w.rarity).toBe(RarityTier.MYTHIC);
      });
      mythicContent.locations.forEach(l => {
        expect(l.rarity).toBe(RarityTier.MYTHIC);
      });
    });
  });

  describe('One Piece Lore Accuracy', () => {
    test('should have canonical Devil Fruits', () => {
      const gomuGomu = allDevilFruits.find(df => df.id === 'gomu-gomu');
      const meraMe = allDevilFruits.find(df => df.id === 'mera-mera');
      const yamiYami = allDevilFruits.find(df => df.id === 'yami-yami');
      
      expect(gomuGomu).toBeDefined();
      expect(gomuGomu?.notableUsers).toContain('Monkey D. Luffy');
      
      expect(meraMe).toBeDefined();
      expect(meraMe?.type).toBe('Logia');
      
      expect(yamiYami).toBeDefined();
      expect(yamiYami?.rarity).toBe(RarityTier.MYTHIC);
    });

    test('should have canonical weapons', () => {
      const yoru = allWeapons.find(w => w.id === 'yoru');
      const enma = allWeapons.find(w => w.id === 'enma');
      
      expect(yoru).toBeDefined();
      expect(yoru?.grade).toBe('Supreme');
      expect(yoru?.notableUsers).toContain('Dracule Mihawk');
      
      expect(enma).toBeDefined();
      expect(enma?.grade).toBe('Great');
      expect(enma?.notableUsers).toContain('Roronoa Zoro');
    });

    test('should have canonical locations', () => {
      const laughTale = allLocations.find(l => l.id === 'laugh-tale');
      const marineford = allLocations.find(l => l.id === 'marineford');
      const wano = allLocations.find(l => l.id === 'wano-country');
      
      expect(laughTale).toBeDefined();
      expect(laughTale?.rarity).toBe(RarityTier.MYTHIC);
      expect(laughTale?.sea).toBe('New World');
      
      expect(marineford).toBeDefined();
      expect(marineford?.dangerLevel).toBe(10);
      
      expect(wano).toBeDefined();
      expect(wano?.rarity).toBe(RarityTier.MYTHIC);
    });

    test('should have canonical fighting styles', () => {
      const santoryu = allFightingStyles.find(fs => fs.id === 'santoryu');
      const fishmanKarate = allFightingStyles.find(fs => fs.id === 'fishman-karate');
      
      expect(santoryu).toBeDefined();
      expect(santoryu?.notableUsers).toContain('Roronoa Zoro');
      expect(santoryu?.rarity).toBe(RarityTier.LEGENDARY);
      
      expect(fishmanKarate).toBeDefined();
      expect(fishmanKarate?.origin).toBe('Fishman Island');
    });

    test('should have canonical crew roles and allegiances', () => {
      const captain = allCrewRoles.find(cr => cr.id === 'captain');
      const strawHats = allAllegiances.find(a => a.id === 'straw-hat-pirates');
      
      expect(captain).toBeDefined();
      expect(captain?.rarity).toBe(RarityTier.LEGENDARY);
      expect(captain?.powerBonus).toBeGreaterThanOrEqual(10);
      
      expect(strawHats).toBeDefined();
      expect(strawHats?.reputation).toBe('Heroic');
      expect(strawHats?.notableMembers).toContain('Monkey D. Luffy');
    });
  });
});