import { useLaboratoryStore } from "./laboratoryStore";

describe("LaboratoryStore", () => {
  const initialStoreState = useLaboratoryStore.getState();

  beforeEach(() => {
    useLaboratoryStore.setState(initialStoreState, true);
  });

  it("should add a component and calculate mass reduction correctly", () => {
    const store = useLaboratoryStore.getState();
    expect(store.selectedComponents.length).toBe(0);
    expect(store.totalMassReduction).toBe(0);

    const testComponent = {
      id: "test-01",
      name: "Test Yadrosi",
      type: "Kvant" as const,
      energyCost: 1000,
      massReduction: 500,
      description: "Test description",
    };

    store.addComponent(testComponent);

    const updatedStore = useLaboratoryStore.getState();
    expect(updatedStore.selectedComponents.length).toBe(1);
    expect(updatedStore.totalMassReduction).toBe(500);
    expect(updatedStore.totalEnergyRequired).toBe(1000);
  });

  it("should remove a component and reset mass correctly", () => {
    const store = useLaboratoryStore.getState();
    const testComponent = {
      id: "test-01",
      name: "Test Yadrosi",
      type: "Kvant" as const,
      energyCost: 1000,
      massReduction: 500,
      description: "Test description",
    };

    store.addComponent(testComponent);
    expect(useLaboratoryStore.getState().selectedComponents.length).toBe(1);

    useLaboratoryStore.getState().removeComponent("test-01");

    const afterRemoveStore = useLaboratoryStore.getState();
    expect(afterRemoveStore.selectedComponents.length).toBe(0);
    expect(afterRemoveStore.totalMassReduction).toBe(0);
  });
});
