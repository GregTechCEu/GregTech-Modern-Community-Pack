ServerEvents.recipes((event) => {
  const greg = event.recipes.gtceu;
  // extended shits
  event.remove({ id: "extendedae:epp" });
  greg
    .assembler("extended_pattern_provider")
    .itemInputs(
      "ae2:pattern_provider",
      "4x ae2:engineering_processor",
      "gtceu:soc",
      "#gtceu:circuits/hv",
    )
    .circuit(1)
    .itemOutputs("extendedae:ex_pattern_provider")
    .duration(200)
    .EUt(50);
  event.remove({ id: "extendedae:ei" });
  greg
    .assembler("extended_interface")
    .itemInputs(
      "ae2:interface",
      "4x ae2:logic_processor",
      "gtceu:soc",
      "#gtceu:circuits/hv",
    )
    .circuit(1)
    .itemOutputs("extendedae:ex_interface")
    .duration(200)
    .EUt(50);

  // extended upgrades (like thermal)
  event.remove({ id: "extendedae:ex_pattern_provider_upgrade" });
  greg
    .assembler("extended_pattern_provider_upgrade")
    .itemInputs(
      "4x ae2:engineering_processor",
      "gtceu:soc",
      "#gtceu:circuits/hv",
    )
    .circuit(2)
    .itemOutputs("extendedae:pattern_provider_upgrade")
    .duration(180)
    .EUt(50);
  event.remove({ id: "extendedae:ex_interface_upgrade" });
  greg
    .assembler("extended_interface_upgrade")
    .itemInputs("4x ae2:logic_processor", "gtceu:soc", "#gtceu:circuits/hv")
    .circuit(2)
    .itemOutputs("extendedae:interface_upgrade")
    .duration(180)
    .EUt(50);

  // infinite cells
  event.remove({ id: "extendedae:water_cell" });
  greg
    .canner("infinite_water_cell")
    .itemInputs("ae2:fluid_cell_housing", "gtceu:infinite_water_cover")
    .itemOutputs("extendedae:infinity_water_cell")
    .duration(100)
    .EUt(GTValues.VA[GTValues.HV]);
  event.remove({ id: "extendedae:cobblestone_cell" });
  greg
    .canner("infinite_cobblestone_cell")
    .itemInputs("ae2:item_cell_housing", "gtceu:infinite_water_cover")
    .inputFluids("minecraft:lava 5000")
    .itemOutputs("extendedae:infinity_cobblestone_cell")
    .duration(100)
    .EUt(600);
  event.remove({ id: "extendedae:void_cell" });
  greg
    .canner("void_cell")
    .itemInputs("ae2:item_cell_housing", "gtceu:advanced_item_voiding_cover")
    .itemOutputs("extendedae:void_cell")
    .duration(100)
    .EUt(600);

  event.remove({ id: "extendedae:wireless_connector" });
  event.remove({ id: "extendedae:wireless_hub_upgrade" });
  greg
    .assembly_line("wireless_connector")
    .itemInputs(
      "gtceu:luv_machine_casing",
      "2x gtceu:luv_sensor",
      "gtceu:luv_emitter",
      "gtceu:quantum_star",
    )
    .inputFluids("gtceu:radon 1000")
    .itemOutputs("2x extendedae:wireless_connect")
    .duration(200)
    .EUt(GTValues.VA[GTValues.IV]);
  greg
    .assembly_line("wireless_hub")
    .itemInputs(
      "2x extendedae:wireless_connect",
      "gtceu:luv_field_generator",
      "16x ae2:fluix_pearl",
      "2x gtceu:luv_emitter",
      "2x gtceu:luv_sensor",
    )
    .inputFluids("gtceu:krypton 1000")
    .itemOutputs("2x extendedae:wireless_hub")
    .duration(300)
    .EUt(GTValues.VA[GTValues.IV]);
  greg
    .packer("wireless_connector_upgrade")
    .itemInputs("extendedae:wireless_hub")
    .itemOutputs(
      "extendedae:wireless_connector_upgrade",
      "extendedae:wireless_connect",
    )
    .circuit(2)
    .duration(200)
    .EUt(GTValues.VA[GTValues.LV]);
  greg
    .assembler("wireless_setup_kit")
    .itemInputs(
      "gtceu:ev_sensor",
      "gtceu:ev_emitter",
      "#gtceu:circuits/iv",
      "2x #c:plates/chromium",
    )
    .itemOutputs("extendedae:wireless_tool")
    .duration(20)
    .EUt(GTValues.VHA[GTValues.IV]);

  event.remove({ id: "extendedae:pattern_modifier" });
  event.shaped("extendedae:pattern_modifier", ["PDP", "AKB", "PCP"], {
    P: "#c:plates/ultimet",
    D: "gtceu:computer_monitor_cover",
    A: "ae2:logic_processor",
    K: "#gtceu:circuits/luv",
    B: "ae2:engineering_processor",
    C: "ae2:calculation_processor",
  });

  event.remove({ id: "extendedae:config_modifier" });
  event.shaped("extendedae:config_modifier", ["PDP", "AKB", "PCP"], {
    P: "#c:plates/sterling_silver",
    D: "gtceu:computer_monitor_cover",
    A: "ae2:logic_processor",
    K: "#gtceu:circuits/hv",
    B: "ae2:engineering_processor",
    C: "ae2:calculation_processor",
  });

  event.remove({ id: "extendedae:ebus_out" });
  greg
    .assembler("gtceu:ebus_out")
    .itemInputs("2x ae2:export_bus", "2x ae2:speed_card", "#gtceu:circuits/hv")
    .itemOutputs("extendedae:ex_export_bus_part")
    .EUt(GTValues.VA[GTValues.HV])
    .duration(100);

  event.remove({ id: "extendedae:ebus_in" });
  greg
    .assembler("gtceu:ebus_in")
    .itemInputs("2x ae2:import_bus", "2x ae2:speed_card", "#gtceu:circuits/hv")
    .itemOutputs("extendedae:ex_import_bus_part")
    .EUt(GTValues.VA[GTValues.HV])
    .duration(100);

  event.remove({ id: "extendedae:epa" });
  event.remove({ id: "extendedae:ex_pattern_access_terminal_upgrade" });
  event.shaped("extendedae:ex_pattern_access_part", ["PL", "Cs"], {
    P: "ae2:pattern_access_terminal",
    L: "ae2:logic_processor",
    C: "#gtceu:circuits/hv",
    s: "#c:tools/screwdrivers",
  });
  greg
    .assembler("exae2_pattern_access")
    .itemInputs(
      "ae2:pattern_access_terminal",
      "#gtceu:circuits/hv",
      "ae2:logic_processor",
    )
    .itemOutputs("extendedae:ex_pattern_access_part")
    .circuit(3)
    .duration(10 * 20)
    .EUt(GTValues.VA[GTValues.MV]);
  greg
    .assembler("exae2_pattern_access_upgrade")
    .itemInputs("#gtceu:circuits/hv", "ae2:logic_processor")
    .itemOutputs("extendedae:pattern_terminal_upgrade")
    .circuit(4)
    .duration(10 * 20)
    .EUt(GTValues.VA[GTValues.MV]);

  event.remove({ id: "extendedae:ex_bus_upgrade" });
  event.remove({ id: "extendedae:ex_bus_upgrade_alt" });
  greg
    .assembler("io_bus_upgrade")
    .itemInputs("2x ae2:speed_card", "#gtceu:circuits/hv")
    .itemOutputs("extendedae:io_bus_upgrade")
    .circuit(1)
    .EUt(GTValues.VA[GTValues.HV])
    .duration(100);

  event.remove({ id: "extendedae:epa_upgrade" });

  event.remove({ id: "extendedae:tape" });
  greg
    .assembler("gtceu:me_packing_tape")
    .itemInputs("gtceu:duct_tape", "#c:dusts/fluix")
    .itemOutputs("extendedae:me_packing_tape")
    .EUt(GTValues.VA[GTValues.MV])
    .duration(50);

  event.remove({ id: "extendedae:tag_storage_bus" });
  event.shapeless("extendedae:tag_storage_bus", [
    "ae2:storage_bus",
    "gtceu:item_tag_filter",
  ]);

  event.remove({ id: "extendedae:tag_export_bus" });
  event.shapeless("extendedae:tag_export_bus", [
    "ae2:export_bus",
    "gtceu:item_tag_filter",
  ]);

  event.remove({ id: "extendedae:precise_storage_bus" });
  event.shapeless("extendedae:precise_storage_bus", [
    "ae2:storage_bus",
    "gtceu:lv_robot_arm",
  ]);

  event.remove({ id: "extendedae:precise_export_bus" });
  event.shapeless("extendedae:precise_export_bus", [
    "ae2:export_bus",
    "gtceu:lv_robot_arm",
  ]);

  event.remove({ id: "extendedae:threshold_export_bus" });
  event.shapeless("extendedae:threshold_export_bus", [
    "ae2:export_bus",
    "gtceu:item_detector_cover",
  ]);

  event.remove({ id: "extendedae:ingredient_buffer" });

  event.remove({ id: "extendedae:ex_drive" });
  greg
    .assembler("gtceu:ex_drive")
    .itemInputs("2x ae2:drive", "2x ae2:capacity_card", "#gtceu:circuits/hv")
    .itemOutputs("extendedae:ex_drive")
    .EUt(GTValues.VA[GTValues.MV])
    .duration(200);

  event.remove({ output: "extendedae:drive_upgrade" });
  greg
    .assembler("gtceu:drive_upgrade")
    .itemInputs("2x ae2:capacity_card", "#gtceu:circuits/hv")
    .circuit(1)
    .itemOutputs("extendedae:drive_upgrade")
    .EUt(GTValues.VA[GTValues.MV])
    .duration(200);

  event.remove({ id: "extendedae:ex_molecular_assembler" });
  greg
    .assembler("gtceu:ex_molecular_assembler")
    .itemInputs(
      "3x ae2:molecular_assembler",
      "2x ae2:capacity_card",
      "#gtceu:circuits/hv",
    )
    .itemOutputs("extendedae:ex_molecular_assembler")
    .EUt(GTValues.VA[GTValues.MV])
    .duration(200);

  event.remove({ id: "extendedae:ex_inscriber" });
  event.remove({ id: "extendedae:ex_charger" });
  event.remove({ id: "extendedae:crystal_fixer" });
  event.remove({ id: "extendedae:caner" });

  event.remove({ id: "extendedae:ex_io_port" });
  greg
    .assembler("gtceu:ex_io_port")
    .itemInputs("2x ae2:io_port", "2x ae2:capacity_card", "ae2:speed_card")
    .itemOutputs("extendedae:ex_io_port")
    .EUt(GTValues.VA[GTValues.MV])
    .duration(200);

  event.remove({ id: "extendedae:fishbig" });
  greg
    .compressor("fishbig")
    .itemInputs("64x minecraft:cookie")
    .itemOutputs("extendedae:fishbig")
    .EUt(1)
    .duration(631152000);

  event.remove({ id: "extendedae:oversize_interface" });
  event.shaped("extendedae:oversize_interface", ["TFT", "EBE", "TAT"], {
    T: "#c:plates/titanium",
    F: "ae2:formation_core",
    E: "extendedae:ex_interface",
    B: "gtceu:hv_buffer",
    A: "ae2:annihilation_core",
  });

  greg
    .mixer("quartz_blend")
    .itemInputs(
      "#c:dusts/certus_quartz",
      "2x #c:dusts/carbon",
      "6x #c:dusts/quartz_sand",
    )
    .itemOutputs("9x extendedae:quartz_blend")
    .duration(80)
    .EUt(GTValues.VHA[GTValues.LV]);

  greg
    .assembler("active_formation_plane")
    .itemInputs(
      "ae2:formation_plane",
      "gtceu:mv_electric_piston",
      "ae2:formation_core",
      "extendedae:ex_export_bus_part",
    )
    .itemOutputs("extendedae:active_formation_plane")
    .duration(80)
    .EUt(GTValues.VHA[GTValues.HV]);

  greg
    .assembler("smart_annihilation_plane")
    .itemInputs(
      "ae2:annihilation_plane",
      "gtceu:mv_electric_piston",
      "ae2:annihilation_core",
      "extendedae:ex_import_bus_part",
    )
    .itemOutputs("extendedae:smart_annihilation_plane")
    .duration(80)
    .EUt(GTValues.VHA[GTValues.HV]);

  greg
    .assembler("crystal_fixer")
    .itemInputs(
      "gtceu:hv_machine_hull",
      "4x ae2:charged_certus_quartz_crystal",
      "2x #ae2:glass_cable",
    )
    .itemOutputs("extendedae:crystal_fixer")
    .duration(20)
    .EUt(GTValues.VHA[GTValues.MV]);

  event.remove({ output: "extendedae:assembler_matrix_frame" });
  event.remove({ output: "extendedae:assembler_matrix_wall" });
  event.remove({ output: "extendedae:assembler_matrix_pattern" });
  event.remove({ output: "extendedae:assembler_matrix_crafter" });
  event.remove({ output: "extendedae:assembler_matrix_speed" });
  event.remove({ id: "extendedae:assembler_matrix_glass" });

  event.remove({ output: "extendedae:circuit_cutter" });
  event.remove({ type: "extendedae:circuit_cutter" });

  event.remove({ id: "extendedae:silicon_decompress" });

  // Entro ingot stuff
  event.remove({ id: "extendedae:transform/entro_ingot" });

  // Crystal Assembler stuff
  event.remove({ type: "extendedae:crystal_assembler" });
  event.remove({ output: "extendedae:machine_frame" });
  event.remove({ id: "extendedae:crystal_assembler" });
});
