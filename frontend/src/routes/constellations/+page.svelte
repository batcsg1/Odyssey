<script>
  import "$lib/styles/voyage.css";
  import { reveal } from "$lib/actions/reveal.js";
  import VolumeCover from "$lib/components/voyage/VolumeCover.svelte";
  import Catalogue from "$lib/components/voyage/Catalogue.svelte";
  import cover from "$lib/Images/constellation.webp";

  let { data } = $props();
  const { constellations, error } = data;
</script>

<main class="voyage">
  <VolumeCover
    series="Odyssey · Volume I"
    title="Constellations"
    image={cover}
    alt="A constellation traced across the Milky Way"
  />

  <section id="intro" class="voyage-intro" use:reveal>
    <p class="voyage-series">Introduction</p>
    <h2>What are constellations?</h2>
    <p>
      Constellations are patterns of stars that have been identified and named
      by various cultures throughout history. They often represent mythological
      figures, animals, or objects and have been used for navigation,
      storytelling, and as a way to organize the night sky. There are 88
      officially recognized constellations, each with its own unique set of
      stars and stories.
    </p>
  </section>

  <Catalogue
    location="constellations"
    noun="constellations"
    icon={"\u{E370}"}
    items={constellations?.data}
    {error}
    subtitle={(c) => c.shape}
    badge={(c) => c.abbreviation}
    fields={[
      { key: "area", label: "Area", format: (v) => (v == null ? null : `${v.toLocaleString()} sq°`) },
      { key: "abbreviation", label: "Abbreviation" },
    ]}
    sortOptions={[{ key: "area", label: "Area" }]}
  />
</main>
