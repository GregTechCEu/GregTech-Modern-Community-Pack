const $AEItems = Java.loadClass("appeng.core.definitions.AEItems");
const $DeferredBlock = Java.loadClass(
  "net.neoforged.neoforge.registries.DeferredBlock",
);

GTCEuStartupEvents.materialModification((event) => {
  const fluix_material = GTRegistries.MATERIALS.get("gtceu:fluix");
  TagPrefix.gem.setIgnored(fluix_material, $AEItems.FLUIX_CRYSTAL.holder());
  TagPrefix.gemFlawless.setIgnored(fluix_material);
  TagPrefix.gemExquisite.setIgnored(fluix_material);
  TagPrefix.block.modifyMaterialAmount(fluix_material, 4);
  // This is a hack as we cannot access the deferred holder AE uses internally
  TagPrefix.block.setIgnoredBlock(
    fluix_material,
    $DeferredBlock.createBlock("ae2:fluix_block"),
  );
});
