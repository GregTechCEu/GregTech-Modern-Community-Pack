GTCEuStartupEvents.materialModification((event) => {
  GTMaterials.HSLASteel.get().addFlags(GTMaterialFlags.GENERATE_SPRING);
  GTMaterials.HSLASteel.get().addFlags(GTMaterialFlags.GENERATE_LONG_ROD);
  GTMaterials.Iridium.get().addFlags(GTMaterialFlags.GENERATE_FRAME);
  GTMaterials.Cobalt.get().addFlags(GTMaterialFlags.GENERATE_FINE_WIRE);
});
