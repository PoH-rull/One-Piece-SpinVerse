// Integration tests for conditional wheel systems
import { 
  devilFruitWheelConfig,
  devilFruitTypeWheelConfig,
  parameciaFruitsWheelConfig,
  zoanFruitsWheelConfig,
  ancientZoanFruitsWheelConfig,
  mythicalZoanFruitsWheelConfig,
  logiaFruitsWheelConfig,
  weaponWheelConfig,
  weaponTypeWheelConfig,
  weaponGradeWheelConfig,
  raceWheelConfig,
  fishmanSubraceWheelConfig,
  minkSubraceWheelConfig,
  giantSubraceWheelConfig,
  skyIslanderSubraceWheelConfig
} from '../index';
import { validateConditionalWheels, validateWheelConfig } from '../../../utils/conditionalWheels';
import { WheelCategory, DevilFruitType, WeaponUsage, WeaponGrade } from '../../../types';

describe('Conditional Wheels Integration', () => {
  describe('Devil Fruit Conditional System', () => {
    it('should have valid main Devil Fruit wheel configuration', () => {
      expect(devilFruitWheelConfig.id).toBe('devil_fruit');
      expect(devilFruitWheelConfig.category).toBe(WheelCategory.DEVIL_FRUIT);
      expect(devilFruitWheelConfig.hasSubwheel).toBe(true);
      expect(devilFruitWheelConfig.conditionalWheels).toBeDefined();
      expect(devilFruitWheelConfig.conditionalWheels!.length).toBe(1);

      const errors = validateWheelConfig(devilFruitWheelConfig);
      expect(errors).toHaveLength(0);
    });

    it('should have valid Devil Fruit type wheel configuration', () => {
      expect(devilFruitTypeWheelConfig.id).toBe('devil_fruit_type');
      expect(devilFruitTypeWheelConfig.category).toBe(WheelCategory.DEVIL_FRUIT_TYPE);
      expect(devilFruitTypeWheelConfig.conditionalWheels).toBeDefined();
      expect(devilFruitTypeWheelConfig.conditionalWheels!.length).toBe(5);

      const errors = validateWheelConfig(devilFruitTypeWheelConfig);
      expect(errors).toHaveLength(0);
    });

    it('should have all Devil Fruit type items with correct names', () => {
      const typeNames = devilFruitTypeWheelConfig.items.map(item => item.name);
      expect(typeNames).toContain(DevilFruitType.PARAMECIA);
      expect(typeNames).toContain(DevilFruitType.ZOAN);
      expect(typeNames).toContain(DevilFruitType.ANCIENT_ZOAN);
      expect(typeNames).toContain(DevilFruitType.MYTHICAL_ZOAN);
      expect(typeNames).toContain(DevilFruitType.LOGIA);
    });

    it('should have valid specific fruit wheel configurations', () => {
      const fruitWheels = [
        parameciaFruitsWheelConfig,
        zoanFruitsWheelConfig,
        ancientZoanFruitsWheelConfig,
        mythicalZoanFruitsWheelConfig,
        logiaFruitsWheelConfig
      ];

      fruitWheels.forEach(wheelConfig => {
        expect(wheelConfig.category).toBe(WheelCategory.DEVIL_FRUIT_SPECIFIC);
        expect(wheelConfig.items.length).toBeGreaterThan(0);
        
        const errors = validateWheelConfig(wheelConfig);
        expect(errors).toHaveLength(0);
      });
    });

    it('should have proper conditional wheel linkage for Devil Fruits', () => {
      const errors = validateConditionalWheels(devilFruitWheelConfig);
      expect(errors).toHaveLength(0);

      const typeErrors = validateConditionalWheels(devilFruitTypeWheelConfig);
      expect(typeErrors).toHaveLength(0);
    });

    it('should have authentic One Piece Devil Fruits', () => {
      // Check for some iconic fruits
      const parameciaNames = parameciaFruitsWheelConfig.items.map(item => item.name);
      expect(parameciaNames.some(name => name.includes('Gomu Gomu'))).toBe(true);
      expect(parameciaNames.some(name => name.includes('Gura Gura'))).toBe(true);

      const logiaNames = logiaFruitsWheelConfig.items.map(item => item.name);
      expect(logiaNames.some(name => name.includes('Mera Mera'))).toBe(true);
      expect(logiaNames.some(name => name.includes('Goro Goro'))).toBe(true);
    });
  });

  describe('Weapon Conditional System', () => {
    it('should have valid main weapon wheel configuration', () => {
      expect(weaponWheelConfig.id).toBe('weapon');
      expect(weaponWheelConfig.category).toBe(WheelCategory.WEAPON);
      expect(weaponWheelConfig.hasSubwheel).toBe(true);
      expect(weaponWheelConfig.conditionalWheels).toBeDefined();
      expect(weaponWheelConfig.conditionalWheels!.length).toBe(3); // single, dual_wield, master

      const errors = validateWheelConfig(weaponWheelConfig);
      expect(errors).toHaveLength(0);
    });

    it('should have all weapon usage options', () => {
      const usageNames = weaponWheelConfig.items.map(item => item.name);
      expect(usageNames).toContain(WeaponUsage.BAREHANDED);
      expect(usageNames).toContain(WeaponUsage.SINGLE);
      expect(usageNames).toContain(WeaponUsage.DUAL_WIELD);
      expect(usageNames).toContain(WeaponUsage.MASTER);
    });

    it('should have valid weapon type wheel configuration', () => {
      expect(weaponTypeWheelConfig.id).toBe('weapon_type');
      expect(weaponTypeWheelConfig.category).toBe(WheelCategory.WEAPON_TYPE);
      expect(weaponTypeWheelConfig.conditionalWheels).toBeDefined();
      expect(weaponTypeWheelConfig.conditionalWheels!.length).toBe(weaponTypeWheelConfig.items.length);

      const errors = validateWheelConfig(weaponTypeWheelConfig);
      expect(errors).toHaveLength(0);
    });

    it('should have valid weapon grade wheel configuration', () => {
      expect(weaponGradeWheelConfig.id).toBe('weapon_grade');
      expect(weaponGradeWheelConfig.category).toBe(WheelCategory.WEAPON_GRADE);

      const gradeNames = weaponGradeWheelConfig.items.map(item => item.name);
      expect(gradeNames).toContain(WeaponGrade.NORMAL);
      expect(gradeNames).toContain(WeaponGrade.SKILLFUL);
      expect(gradeNames).toContain(WeaponGrade.GREAT);
      expect(gradeNames).toContain(WeaponGrade.SUPREME);
      expect(gradeNames).toContain(WeaponGrade.BLACK_BLADE);

      const errors = validateWheelConfig(weaponGradeWheelConfig);
      expect(errors).toHaveLength(0);
    });

    it('should have proper conditional wheel linkage for weapons', () => {
      const errors = validateConditionalWheels(weaponWheelConfig);
      expect(errors).toHaveLength(0);

      const typeErrors = validateConditionalWheels(weaponTypeWheelConfig);
      expect(typeErrors).toHaveLength(0);
    });

    it('should not trigger conditional wheels for barehanded', () => {
      const barehandedItem = weaponWheelConfig.items.find(item => item.id === 'barehanded');
      expect(barehandedItem).toBeDefined();
      
      const hasConditional = weaponWheelConfig.conditionalWheels!.some(
        conditional => conditional.triggerValue === 'barehanded'
      );
      expect(hasConditional).toBe(false);
    });
  });

  describe('Race Subrace Conditional System', () => {
    it('should have valid main race wheel configuration', () => {
      expect(raceWheelConfig.id).toBe('race');
      expect(raceWheelConfig.category).toBe(WheelCategory.RACE);
      expect(raceWheelConfig.hasSubwheel).toBe(true);
      expect(raceWheelConfig.conditionalWheels).toBeDefined();
      expect(raceWheelConfig.conditionalWheels!.length).toBe(4); // fishman, mink, giant, sky_islander

      const errors = validateWheelConfig(raceWheelConfig);
      expect(errors).toHaveLength(0);
    });

    it('should have valid subrace wheel configurations', () => {
      const subraceWheels = [
        fishmanSubraceWheelConfig,
        minkSubraceWheelConfig,
        giantSubraceWheelConfig,
        skyIslanderSubraceWheelConfig
      ];

      subraceWheels.forEach(wheelConfig => {
        expect(wheelConfig.category).toBe(WheelCategory.SUBRACE);
        expect(wheelConfig.items.length).toBeGreaterThan(0);
        
        const errors = validateWheelConfig(wheelConfig);
        expect(errors).toHaveLength(0);
      });
    });

    it('should have proper conditional wheel linkage for races', () => {
      const errors = validateConditionalWheels(raceWheelConfig);
      expect(errors).toHaveLength(0);
    });

    it('should have authentic One Piece races and subraces', () => {
      // Check main races
      const raceNames = raceWheelConfig.items.map(item => item.name);
      expect(raceNames).toContain('Human');
      expect(raceNames).toContain('Fishman');
      expect(raceNames).toContain('Mink');
      expect(raceNames).toContain('Giant');
      expect(raceNames).toContain('Lunarian');

      // Check fishman subraces
      const fishmanSubraceNames = fishmanSubraceWheelConfig.items.map(item => item.name);
      expect(fishmanSubraceNames).toContain('Shark');
      expect(fishmanSubraceNames).toContain('Octopus');

      // Check mink subraces
      const minkSubraceNames = minkSubraceWheelConfig.items.map(item => item.name);
      expect(minkSubraceNames).toContain('Cat');
      expect(minkSubraceNames).toContain('Dog');
    });

    it('should not trigger subrace wheels for races without subraces', () => {
      const humanItem = raceWheelConfig.items.find(item => item.id === 'human');
      expect(humanItem).toBeDefined();
      
      const hasConditional = raceWheelConfig.conditionalWheels!.some(
        conditional => conditional.triggerValue === 'human'
      );
      expect(hasConditional).toBe(false);
    });
  });

  describe('Cross-System Validation', () => {
    it('should have consistent power level scaling across all wheels', () => {
      // Devil Fruit power levels should be higher for rarer types
      const logiaItems = logiaFruitsWheelConfig.items;
      const parameciaItems = parameciaFruitsWheelConfig.items;
      
      const avgLogiaPower = logiaItems.reduce((sum, item) => sum + (item.powerLevel || 0), 0) / logiaItems.length;
      const avgParameciaPower = parameciaItems.reduce((sum, item) => sum + (item.powerLevel || 0), 0) / parameciaItems.length;
      
      expect(avgLogiaPower).toBeGreaterThan(avgParameciaPower);
    });

    it('should have consistent rarity distributions', () => {
      const allWheels = [
        devilFruitWheelConfig,
        devilFruitTypeWheelConfig,
        weaponWheelConfig,
        weaponTypeWheelConfig,
        weaponGradeWheelConfig,
        raceWheelConfig
      ];

      allWheels.forEach(wheel => {
        const totalProbability = wheel.items.reduce((sum, item) => sum + item.probability, 0);
        expect(Math.abs(totalProbability - 100)).toBeLessThan(0.01);
      });
    });

    it('should have unique IDs across all wheel items', () => {
      const allWheels = [
        devilFruitWheelConfig,
        devilFruitTypeWheelConfig,
        parameciaFruitsWheelConfig,
        zoanFruitsWheelConfig,
        ancientZoanFruitsWheelConfig,
        mythicalZoanFruitsWheelConfig,
        logiaFruitsWheelConfig,
        weaponWheelConfig,
        weaponTypeWheelConfig,
        weaponGradeWheelConfig,
        raceWheelConfig,
        fishmanSubraceWheelConfig,
        minkSubraceWheelConfig,
        giantSubraceWheelConfig,
        skyIslanderSubraceWheelConfig
      ];

      const allIds: string[] = [];
      allWheels.forEach(wheel => {
        wheel.items.forEach(item => {
          expect(allIds).not.toContain(item.id);
          allIds.push(item.id);
        });
      });
    });
  });
});