package beloong.recipecheck;

import com.google.gson.*;
import com.mojang.serialization.JsonOps;
import net.minecraft.core.RegistryAccess;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.server.MinecraftServer;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.crafting.*;
import net.neoforged.fml.ModList;
import net.neoforged.fml.common.Mod;
import net.neoforged.neoforge.common.NeoForge;
import net.neoforged.neoforge.event.server.ServerStartedEvent;

import java.io.*;
import java.nio.file.*;
import java.util.*;

/** Only runs in the disposable server created by check.py. */
@Mod("beloong_recipe_probe")
public final class RecipeProbe {
    private static final Gson JSON = new Gson();
    private static final Set<String> CUSTOM = Set.of("iceandfire:dragonforge",
        "ultramarine:composite_smelting", "irons_spellbooks:alchemist_cauldron_brew",
        "farmersdelight:cutting", "eternal_starlight:alloy", "touhou_little_maid:altar_recipe");

    public RecipeProbe() {
        if (Boolean.getBoolean("beloong.recipeProbe")) NeoForge.EVENT_BUS.addListener(this::run);
    }

    private static String item(ItemStack stack) {
        return stack.isEmpty() ? "-" : BuiltInRegistries.ITEM.getKey(stack.getItem()).toString();
    }

    private static Ingredient decode(JsonObject data, String key, RegistryAccess access) {
        return Ingredient.CODEC.parse(access.createSerializationContext(JsonOps.INSTANCE), data.get(key)).getOrThrow();
    }

    private Map<String, Object> describe(RecipeHolder<?> holder, RegistryAccess access) {
        var r = holder.value();
        var row = new LinkedHashMap<String, Object>();
        String type = BuiltInRegistries.RECIPE_TYPE.getKey(r.getType()).toString();
        row.put("id", holder.id().toString());
        row.put("type", type);
        try {
            var result = r.getResultItem(access);
            row.put("output", item(result));
            row.put("count", result.getCount());
            var slots = new ArrayList<>(r.getIngredients());
            if (r instanceof ShapedRecipe s) row.put("width", s.getWidth());
            // These serializers don't expose every input through getIngredients().
            if (r instanceof SmithingRecipe || type.equals("farmersdelight:cutting")
                    || CUSTOM.contains(type) && slots.isEmpty()) {
                var data = Recipe.CODEC.encodeStart(access.createSerializationContext(JsonOps.INSTANCE), r)
                    .getOrThrow().getAsJsonObject();
                String[] keys = switch (type) {
                    case "minecraft:smithing" -> new String[]{"template", "base", "addition"};
                    case "iceandfire:dragonforge" -> new String[]{"input", "blood"};
                    case "ultramarine:composite_smelting" -> new String[]{"primary_ingredient", "secondary_ingredient"};
                    case "irons_spellbooks:alchemist_cauldron_brew" -> new String[]{"input"};
                    default -> new String[0];
                };
                if (keys.length > 0) slots.clear();
                for (String key : keys) {
                    if (!data.has(key)) {
                        row.put("error", "非标准槽位，缺少 " + key);
                        return row;
                    }
                    slots.add(decode(data, key, access));
                }
                if (data.has("tool")) row.put("tool", data.get("tool").toString());
                if (data.has("dragonType")) row.put("variant", data.get("dragonType").getAsString());
                if (data.has("base_fluid")) row.put("variant", data.getAsJsonObject("base_fluid").get("id").getAsString());
            }
            var inputs = new ArrayList<List<String>>();
            for (var slot : slots) {
                var values = Arrays.stream(slot.getItems()).filter(s -> !s.isEmpty())
                    .map(RecipeProbe::item).distinct().sorted().toList();
                if (values.isEmpty() && !slot.isEmpty()) row.put("emptyTag", true);
                if (!slot.isSimple()) row.put("complex", true);
                inputs.add(values);
            }
            row.put("inputs", inputs);
        } catch (RuntimeException ex) {
            row.put("error", ex.toString());
        }
        return row;
    }

    private static List<String> describeStacks(List<ItemStack> stacks) {
        return stacks.stream().map(s -> s.isEmpty() ? "-" :
            item(s) + " × " + s.getCount() + (s.getComponentsPatch().isEmpty() ? "" : " " + s.getComponentsPatch())).toList();
    }

    @SuppressWarnings({"rawtypes", "unchecked"})
    private static Map<String, Object> verify(MinecraftServer server, JsonObject request,
                                               List<RecipeHolder<CraftingRecipe>> crafting) {
        var stacks = new ArrayList<ItemStack>();
        for (var value : request.getAsJsonArray("grid")) {
            var id = value.getAsString();
            stacks.add(id.equals("-") ? ItemStack.EMPTY :
                new ItemStack(BuiltInRegistries.ITEM.getOptional(ResourceLocation.parse(id)).orElseThrow()));
        }
        int width = request.get("width").getAsInt();
        RecipeInput input = switch (request.get("type").getAsString()) {
            case "minecraft:crafting" -> CraftingInput.of(width, stacks.size() / width, stacks);
            case "minecraft:smithing" -> new SmithingRecipeInput(stacks.get(0), stacks.get(1), stacks.get(2));
            default -> new SingleRecipeInput(stacks.getFirst());
        };
        var out = new TreeMap<String, Object>();
        var holders = new ArrayList<RecipeHolder<?>>();
        if (input instanceof CraftingInput) {
            // Include special recipes whose ingredients are not enumerable.
            holders.addAll(crafting);
        } else {
            for (var id : request.getAsJsonArray("ids"))
                holders.add(server.getRecipeManager().byKey(ResourceLocation.parse(id.getAsString())).orElseThrow());
        }
        for (var holder : holders) {
            Recipe recipe = holder.value();
            String id = holder.id().toString();
            try {
                if (!recipe.matches(input, server.overworld())) continue;
                ItemStack stack = recipe.assemble(input, server.registryAccess());
                out.put(id, Map.of("item", item(stack), "output", describeStacks(List.of(stack)).getFirst(),
                    "remaining", describeStacks(recipe.getRemainingItems(input))));
            } catch (RuntimeException e) {
                out.put(id, Map.of("error", e.toString()));
            }
        }
        return out;
    }

    private void run(ServerStartedEvent event) {
        var server = event.getServer();
        try {
            if (ModList.get().isLoaded("polymorph")) throw new IllegalStateException("Polymorph is loaded");
            var manager = server.getRecipeManager();
            var crafting = manager.getAllRecipesFor(RecipeType.CRAFTING);
            try (var writer = Files.newBufferedWriter(Path.of("recipes.jsonl"))) {
                for (var holder : manager.getRecipes()) {
                    var type = BuiltInRegistries.RECIPE_TYPE.getKey(holder.value().getType()).toString();
                    if (type.startsWith("minecraft:") || CUSTOM.contains(type)) {
                        writer.write(JSON.toJson(describe(holder, server.registryAccess())));
                        writer.newLine();
                    }
                }
            }
            Files.writeString(Path.of("ready"), Integer.toString(manager.getRecipes().size()));
            // Keep the registry and world on the server thread until the candidate grids arrive.
            for (int i = 0; i < 1200 && !Files.exists(Path.of("queries.jsonl")); i++) Thread.sleep(100);
            try (var reader = Files.newBufferedReader(Path.of("queries.jsonl"));
                 var writer = Files.newBufferedWriter(Path.of("matches.jsonl"))) {
                for (String line; (line = reader.readLine()) != null;) {
                    writer.write(JSON.toJson(verify(server, JsonParser.parseString(line).getAsJsonObject(), crafting)));
                    writer.newLine();
                }
            }
            Files.createFile(Path.of("done"));
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            server.halt(false);
        }
    }
}
