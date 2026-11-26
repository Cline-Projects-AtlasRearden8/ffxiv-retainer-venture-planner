/* FFXIV Retainer Venture Planner - Unit Tests */
const { loadVentures, saveVentures, loadItemGoals, saveItemGoals, loadGilTargets, saveGilTargets } = require('./app.js');

describe('FFXIV Retainer Venture Planner - Data Layer', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('Venture Storage', () => {
    test('loadVentures returns empty array when no data', () => {
      expect(loadVentures()).toEqual([]);
    });

    test('saveVentures and loadVentures roundtrip', () => {
      saveVentures([{ name: 'Test Venture', duration: 30, startTime: Date.now() }]);
      expect(loadVentures()).toHaveLength(1);
      expect(loadVentures()[0].name).toBe('Test Venture');
    });

    test('saveVentures replaces existing data', () => {
      saveVentures([{ name: 'First', duration: 10, startTime: Date.now() }]);
      saveVentures([{ name: 'Second', duration: 20, startTime: Date.now() }]);
      expect(loadVentures()).toHaveLength(1);
      expect(loadVentures()[0].name).toBe('Second');
    });
  });

  describe('Item Goal Storage', () => {
    test('loadItemGoals returns empty array when no data', () => {
      expect(loadItemGoals()).toEqual([]);
    });

    test('saveItemGoals and loadItemGoals roundtrip', () => {
      saveItemGoals([{ name: 'Mythrite', quantity: 5 }]);
      expect(loadItemGoals()).toHaveLength(1);
      expect(loadItemGoals()[0].name).toBe('Mythrite');
      expect(loadItemGoals()[0].quantity).toBe(5);
    });
  });

  describe('Gil Target Storage', () => {
    test('loadGilTargets returns empty array when no data', () => {
      expect(loadGilTargets()).toEqual([]);
    });

    test('saveGilTargets and loadGilTargets roundtrip', () => {
      saveGilTargets([{ amount: 1000000 }]);
      expect(loadGilTargets()).toHaveLength(1);
      expect(loadGilTargets()[0].amount).toBe(1000000);
    });
  });
});