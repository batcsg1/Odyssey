<script>
  import "$lib/styles/voyage.css";
  import { reveal } from "$lib/actions/reveal.js";
  import VolumeCover from "$lib/components/voyage/VolumeCover.svelte";
  import Catalogue from "$lib/components/voyage/Catalogue.svelte";
  import cover from "$lib/Images/4414.jpg";

  let { data } = $props();
  const { galaxies, error } = data;

  // e.g. 140000000 -> "140M"
  const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
  const lightYears = (v) => (v == null ? null : `${compact.format(v)} ly`);

  // e.g. BARRED_SPIRAL -> "Barred spiral"
  const galaxyType = (type) =>
    type ? type.charAt(0) + type.slice(1).toLowerCase().replaceAll("_", " ") : null;
</script>

<main class="voyage">
  <VolumeCover
    series="Odyssey · Volume II"
    title="Galaxies"
    foil="teal"
    image={cover}
    alt="A spiral galaxy"
  />

  <section id="intro" class="voyage-intro teal" use:reveal>
    <p class="voyage-series">Introduction</p>
    <h2>What are galaxies?</h2>
    <p>
      Galaxies are vast collections of stars, gas, dust, and dark matter bound
      together by gravity. They come in various shapes and sizes, from spiral
      galaxies like our own Milky Way to elliptical and irregular galaxies.
      Studying galaxies helps us understand the formation and evolution of the
      universe, as well as the processes that govern star formation and cosmic
      phenomena. Dive in to explore the wonders of galaxies!
    </p>
  </section>

  <Catalogue
    location="galaxies"
    noun="galaxies"
    icon={"\u{E243}"}
    items={galaxies?.data}
    {error}
    subtitle={(g) => galaxyType(g.type)}
    fields={[
      { key: "distance", label: "Distance", format: lightYears },
      { key: "size", label: "Diameter", format: lightYears },
      { key: "brightness", label: "Magnitude" },
      { key: "constellation", label: "Constellation", format: (c) => c?.name },
    ]}
    sortOptions={[
      { key: "distance", label: "Distance" },
      { key: "size", label: "Diameter" },
      { key: "brightness", label: "Magnitude" },
    ]}
  />
</main>
